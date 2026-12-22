import { app, BrowserWindow, dialog, ipcMain } from "electron";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function progressPath() {
  const dir = app.getPath("userData");
  mkdirSync(dir, { recursive: true });
  return join(dir, "progress.json");
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 1024,
    minHeight: 700,
    backgroundColor: "#f4efe4",
    autoHideMenuBar: true,
    icon: join(root, "assets", "icon.ico"),
    webPreferences: {
      preload: join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile(join(root, "src", "index.html"));
}

app.whenReady().then(() => {
  ipcMain.handle("progress:load", () => {
    const file = progressPath();
    if (!existsSync(file)) return null;
    return JSON.parse(readFileSync(file, "utf8"));
  });
  ipcMain.handle("progress:save", (_event, data) => {
    writeFileSync(progressPath(), JSON.stringify(data, null, 2), "utf8");
    return true;
  });
  ipcMain.handle("progress:export", async (_event, payload) => {
    const result = await dialog.showSaveDialog({
      title: "Export Telugu for PC progress",
      defaultPath: "telugu-pc-progress.json",
      filters: [{ name: "JSON", extensions: ["json"] }],
    });
    if (result.canceled || !result.filePath) return false;
    writeFileSync(result.filePath, payload, "utf8");
    return true;
  });
  ipcMain.handle("progress:import", async () => {
    const result = await dialog.showOpenDialog({
      title: "Import Telugu for PC progress",
      filters: [{ name: "JSON", extensions: ["json"] }],
      properties: ["openFile"],
    });
    if (result.canceled || !result.filePaths[0]) return null;
    return readFileSync(result.filePaths[0], "utf8");
  });
  ipcMain.handle("content:load", () => {
    return {
      course: JSON.parse(readFileSync(join(root, "content", "course.json"), "utf8")),
      scriptLab: JSON.parse(readFileSync(join(root, "content", "script-lab.json"), "utf8")),
      ear: JSON.parse(readFileSync(join(root, "content", "ear-training.json"), "utf8")),
      audioIndex: existsSync(join(root, "content", "audio", "index.json"))
        ? JSON.parse(readFileSync(join(root, "content", "audio", "index.json"), "utf8"))
        : {},
    };
  });
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

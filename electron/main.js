import { app, BrowserWindow, ipcMain } from "electron";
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

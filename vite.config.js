import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { BOOKS } from "./src/data/books.js";

const rendererId = fileURLToPath(
  new URL(
    "./node_modules/@designcodeio/threeui/lib-dist/shaders/bookshelf/bookshelfRenderer.js",
    import.meta.url,
  ),
);

const volumes = BOOKS.map(({ repo, ...volume }) => volume);

// ThreeUI 的书架组件固定内置 7 卷。构建时替换其卷册数据，
// 使场景恰好展示 Portal 指定的 5 本书，其余渲染逻辑保持原样。
function fiveVolumeBookshelf() {
  return {
    name: "five-volume-bookshelf",
    enforce: "pre",
    transform(code, id) {
      const isRenderer =
        id === rendererId ||
        (id.includes("@designcodeio/threeui") && id.includes("bookshelfRenderer.js"));
      if (!isRenderer) return null;

      const start = code.indexOf("const S = [");
      const marker = "], Vr =";
      const end = code.indexOf(marker, start);
      if (start < 0 || end < 0) {
        this.error("未找到 ThreeUI Bookshelf 的卷册数组，无法替换为 5 本书。");
      }

      const replacement = `const S = ${JSON.stringify(volumes, null, 2)}, Vr =`;
      return code.slice(0, start) + replacement + code.slice(end + marker.length);
    },
  };
}

export default defineConfig({
  // GitHub Pages 项目站点路径为 /<repo>/，相对路径可同时兼容项目站点与自定义域名。
  base: "./",
  plugins: [react(), fiveVolumeBookshelf()],
  resolve: {
    alias: {
      "threeui-bookshelf-renderer": rendererId,
    },
  },
  optimizeDeps: {
    exclude: ["threeui-bookshelf-renderer"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
});

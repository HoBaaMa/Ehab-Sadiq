import { lazy, type ComponentType } from "react";

export const projectMdxRegistry: Record<string, ComponentType> = {
  observex: lazy(() => import("./observex.mdx")),
  "blog-api": lazy(() => import("./blog-api.mdx")),
  "todo-list-web-api": lazy(() => import("./todo-list-web-api.mdx")),
  eurofabrics: lazy(() => import("./eurofabrics.mdx")),
};

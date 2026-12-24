import { lazy, type ComponentType } from "react";

type MdxComponentProps = {
  components?: Record<string, ComponentType<never>>;
};

export const projectMdxRegistry: Record<string, ComponentType<MdxComponentProps>> = {
  observex: lazy(() => import("./observex.mdx")),
  "blog-api": lazy(() => import("./blog-api.mdx")),
  verone: lazy(() => import("./verone.mdx")),
  eurofabrics: lazy(() => import("./eurofabrics.mdx")),
};

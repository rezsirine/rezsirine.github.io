import { jsxDEV as reactJsxDEV, Fragment } from "react/jsx-dev-runtime";
import { translateProps } from "./language";
export { Fragment };
export type { JSX } from "react/jsx-dev-runtime";
export const jsxDEV: typeof reactJsxDEV = (type, props, key, isStatic, source, self) =>
  reactJsxDEV(type, translateProps(props as Record<string, unknown>), key, isStatic, source, self);

import { jsx as reactJsx, jsxs as reactJsxs, Fragment } from "react/jsx-runtime";
import { translateProps } from "./language";
export { Fragment };
export type { JSX } from "react/jsx-runtime";
export const jsx: typeof reactJsx = (type, props, key) => reactJsx(type, translateProps(props as Record<string, unknown>), key);
export const jsxs: typeof reactJsxs = (type, props, key) => reactJsxs(type, translateProps(props as Record<string, unknown>), key);

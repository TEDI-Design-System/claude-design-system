var __dsPreview = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // <define:process.env>
  var init_define_process_env = __esm({
    "<define:process.env>"() {
    }
  });

  // react-global:react
  var require_react = __commonJS({
    "react-global:react"(exports, module) {
      init_define_import_meta_env();
      init_define_process_env();
      module.exports = window.React;
    }
  });

  // tedi-namespace:tedi-namespace
  var require_tedi_namespace = __commonJS({
    "tedi-namespace:tedi-namespace"(exports, module) {
      init_define_import_meta_env();
      init_define_process_env();
      module.exports = window.Tedi;
    }
  });

  // react-global:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "react-global:react/jsx-runtime"(exports, module) {
      init_define_import_meta_env();
      init_define_process_env();
      var R = window.React;
      function jsx3(type, props, key) {
        return R.createElement(type, key === void 0 ? props : Object.assign({}, props, { key }));
      }
      module.exports = { jsx: jsx3, jsxs: jsx3, jsxDEV: jsx3, Fragment: R.Fragment };
    }
  });

  // Footer.preview.tsx
  var Footer_preview_exports = {};
  __export(Footer_preview_exports, {
    CustomContent: () => CustomContent2,
    Default: () => Default2,
    DeviceFrameSource: () => DeviceFrameSource2,
    DeviceFrameSourceAccordions: () => DeviceFrameSourceAccordions2,
    DeviceFrameSourceAccordionsOpen: () => DeviceFrameSourceAccordionsOpen2,
    DeviceFrameSourceBottomSection: () => DeviceFrameSourceBottomSection2,
    MaxWidthAndColumns: () => MaxWidthAndColumns2,
    ShowIcons: () => ShowIcons2,
    WithBottomSection: () => WithBottomSection2,
    WithResponsivePlacement: () => WithResponsivePlacement2
  });
  init_define_import_meta_env();
  init_define_process_env();

  // src/tedi/components/layout/footer/footer.stories.tsx
  var footer_stories_exports = {};
  __export(footer_stories_exports, {
    CustomContent: () => CustomContent,
    Default: () => Default,
    DeviceFrameSource: () => DeviceFrameSource,
    DeviceFrameSourceAccordions: () => DeviceFrameSourceAccordions,
    DeviceFrameSourceAccordionsOpen: () => DeviceFrameSourceAccordionsOpen,
    DeviceFrameSourceBottomSection: () => DeviceFrameSourceBottomSection,
    DeviceSize: () => DeviceSize,
    LogoPosition: () => LogoPosition,
    MaxWidthAndColumns: () => MaxWidthAndColumns,
    ShowIcons: () => ShowIcons,
    WithBottomSection: () => WithBottomSection,
    WithResponsivePlacement: () => WithResponsivePlacement,
    default: () => footer_stories_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  var import_react2 = __toESM(require_react(), 1);

  // .storybook/subcomponent-controls.ts
  init_define_import_meta_env();
  init_define_process_env();
  var SEP = "__";
  var ALWAYS_EXCLUDE = ["style", "ref", "key", "defaultServerBreakpoint", "xs", "sm", "md", "lg", "xl", "xxl"];
  var stripQuotes = (value) => value.replace(/^['"]|['"]$/g, "");
  var isNumericLiteral = (value) => /^-?\d+(?:\.\d+)?$/.test(value);
  var inferControl = (type) => {
    switch (type?.name) {
      case "boolean":
        return { control: "boolean" };
      case "number":
        return { control: "number" };
      case "string":
        return { control: "text" };
      case "enum": {
        const literals = (type.value ?? []).map((entry) => stripQuotes(entry.value)).filter((value) => value !== "undefined" && value !== "null");
        if (literals.length === 0) return { control: "text" };
        if (literals.every((value) => value === "true" || value === "false")) return { control: "boolean" };
        if (literals.every(isNumericLiteral)) return { control: "select", options: literals.map(Number) };
        return { control: "select", options: literals };
      }
      default:
        return { control: "object" };
    }
  };
  var subcomponentArgTypes = (component, options) => {
    const { category, prefix, include, exclude = [] } = options;
    const docgen = component;
    const props = docgen.__docgenInfo?.props;
    if (!props) {
      console.warn(
        `[subcomponentArgTypes] No __docgenInfo for "${docgen.displayName ?? category}". Controls will not be generated. Check the react-docgen-typescript config in .storybook/main.ts.`
      );
      return {};
    }
    const skip = /* @__PURE__ */ new Set([...ALWAYS_EXCLUDE, ...exclude]);
    const argTypes = {};
    for (const [name, prop] of Object.entries(props)) {
      if (include && !include.includes(name)) continue;
      if (skip.has(name)) continue;
      const { control, options: controlOptions } = inferControl(prop.type);
      const defaultValue = prop.defaultValue?.value;
      argTypes[`${prefix}${SEP}${name}`] = {
        name,
        description: prop.description || void 0,
        control,
        options: controlOptions,
        table: {
          category,
          type: prop.type ? { summary: prop.type.raw ?? prop.type.name } : void 0,
          defaultValue: defaultValue !== void 0 && defaultValue !== null ? { summary: String(defaultValue) } : void 0
        }
      };
    }
    return argTypes;
  };
  var getSubcomponentProps = (args, prefix) => {
    const head = `${prefix}${SEP}`;
    const props = {};
    for (const [key, value] of Object.entries(args)) {
      if (key.startsWith(head) && value !== void 0 && value !== "") {
        props[key.slice(head.length)] = value;
      }
    }
    return props;
  };
  var getPrimaryComponentProps = (args) => {
    const props = {};
    for (const [key, value] of Object.entries(args)) {
      if (!key.includes(SEP)) props[key] = value;
    }
    return props;
  };

  // src/tedi/helpers/index.ts
  var helpers_exports = {};
  init_define_import_meta_env();
  init_define_process_env();

  // tedi:src/tedi/helpers/hooks/use-is-mounted.ts
  var use_is_mounted_exports = {};
  __export(use_is_mounted_exports, {
    default: () => use_is_mounted_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_is_mounted_exports, __toESM(require_tedi_namespace()));
  var ns = window.Tedi;
  var use_is_mounted_default = ns["useIsMounted"] ?? ns;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_is_mounted_exports);

  // tedi:src/tedi/helpers/hooks/use-safe-id.ts
  var use_safe_id_exports = {};
  __export(use_safe_id_exports, {
    default: () => use_safe_id_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_safe_id_exports, __toESM(require_tedi_namespace()));
  var ns2 = window.Tedi;
  var use_safe_id_default = ns2["useSafeId"] ?? ns2;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_safe_id_exports);

  // tedi:src/tedi/helpers/hooks/use-breakpoint.ts
  var use_breakpoint_exports = {};
  __export(use_breakpoint_exports, {
    default: () => use_breakpoint_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_breakpoint_exports, __toESM(require_tedi_namespace()));
  var ns3 = window.Tedi;
  var use_breakpoint_default = ns3["useBreakpoint"] ?? ns3;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_breakpoint_exports);

  // tedi:src/tedi/helpers/hooks/use-breakpoint-props.ts
  var use_breakpoint_props_exports = {};
  __export(use_breakpoint_props_exports, {
    default: () => use_breakpoint_props_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_breakpoint_props_exports, __toESM(require_tedi_namespace()));
  var ns4 = window.Tedi;
  var use_breakpoint_props_default = ns4["useBreakpointProps"] ?? ns4;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_breakpoint_props_exports);

  // tedi:src/tedi/helpers/hooks/use-element-size.ts
  var use_element_size_exports = {};
  __export(use_element_size_exports, {
    default: () => use_element_size_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_element_size_exports, __toESM(require_tedi_namespace()));
  var ns5 = window.Tedi;
  var use_element_size_default = ns5["useElementSize"] ?? ns5;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_element_size_exports);

  // tedi:src/tedi/helpers/hooks/use-scroll.ts
  var use_scroll_exports = {};
  __export(use_scroll_exports, {
    default: () => use_scroll_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_scroll_exports, __toESM(require_tedi_namespace()));
  var ns6 = window.Tedi;
  var use_scroll_default = ns6["useScroll"] ?? ns6;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_scroll_exports);

  // tedi:src/tedi/helpers/hooks/use-is-touch-device.ts
  var use_is_touch_device_exports = {};
  __export(use_is_touch_device_exports, {
    default: () => use_is_touch_device_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_is_touch_device_exports, __toESM(require_tedi_namespace()));
  var ns7 = window.Tedi;
  var use_is_touch_device_default = ns7["useIsTouchDevice"] ?? ns7;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_is_touch_device_exports);

  // tedi:src/tedi/helpers/hooks/use-file-upload.ts
  var use_file_upload_exports = {};
  __export(use_file_upload_exports, {
    default: () => use_file_upload_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_file_upload_exports, __toESM(require_tedi_namespace()));
  var ns8 = window.Tedi;
  var use_file_upload_default = ns8["useFileUpload"] ?? ns8;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_file_upload_exports);

  // tedi:src/tedi/helpers/hooks/use-what-input.ts
  var use_what_input_exports = {};
  __export(use_what_input_exports, {
    default: () => use_what_input_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_what_input_exports, __toESM(require_tedi_namespace()));
  var ns9 = window.Tedi;
  var use_what_input_default = ns9["useWhatInput"] ?? ns9;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_what_input_exports);

  // tedi:src/tedi/helpers/hooks/use-scroll-fade.ts
  var use_scroll_fade_exports = {};
  __export(use_scroll_fade_exports, {
    default: () => use_scroll_fade_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_scroll_fade_exports, __toESM(require_tedi_namespace()));
  var ns10 = window.Tedi;
  var use_scroll_fade_default = ns10["useScrollFade"] ?? ns10;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_scroll_fade_exports);

  // tedi:src/tedi/helpers/hooks/use-scroll-spy.ts
  var use_scroll_spy_exports = {};
  __export(use_scroll_spy_exports, {
    default: () => use_scroll_spy_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(use_scroll_spy_exports, __toESM(require_tedi_namespace()));
  var ns11 = window.Tedi;
  var use_scroll_spy_default = ns11["useScrollSpy"] ?? ns11;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, use_scroll_spy_exports);

  // tedi:src/tedi/helpers/polymorphic/types.ts
  var types_exports = {};
  __export(types_exports, {
    default: () => types_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(types_exports, __toESM(require_tedi_namespace()));
  var ns12 = window.Tedi;
  var types_default = ns12["types.ts"] ?? ns12;

  // src/tedi/helpers/index.ts
  __reExport(helpers_exports, types_exports);

  // tedi:src/tedi/components/base/typography/text/text.tsx
  var text_exports = {};
  __export(text_exports, {
    default: () => text_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(text_exports, __toESM(require_tedi_namespace()));
  var ns13 = window.Tedi;
  var text_default = ns13["Text"] ?? ns13;

  // tedi:src/tedi/components/navigation/link/link.tsx
  var link_exports = {};
  __export(link_exports, {
    default: () => link_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(link_exports, __toESM(require_tedi_namespace()));
  var ns14 = window.Tedi;
  var link_default = ns14["Link"] ?? ns14;

  // tedi:src/tedi/components/layout/vertical-spacing/index.ts
  var vertical_spacing_exports = {};
  __export(vertical_spacing_exports, {
    default: () => vertical_spacing_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(vertical_spacing_exports, __toESM(require_tedi_namespace()));
  var ns15 = window.Tedi;
  var vertical_spacing_default = ns15["VerticalSpacing"] ?? ns15;

  // tedi:src/tedi/components/layout/footer/footer.tsx
  var footer_exports = {};
  __export(footer_exports, {
    default: () => footer_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(footer_exports, __toESM(require_tedi_namespace()));
  var ns16 = window.Tedi;
  var footer_default = ns16["Footer"] ?? ns16;

  // src/tedi/components/layout/footer/footer-context.ts
  init_define_import_meta_env();
  init_define_process_env();
  var import_react = __toESM(require_react(), 1);
  var FooterContext = (0, import_react.createContext)({
    mobileBreakpoint: "sm"
  });

  // src/tedi/components/layout/footer/footer.stories.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var meta = {
    component: footer_exports.Footer,
    subcomponents: {
      "Footer.Side": footer_exports.Footer.Side,
      "Footer.Body": footer_exports.Footer.Body,
      "Footer.Section": footer_exports.Footer.Section,
      "Footer.Bottom": footer_exports.Footer.Bottom,
      "Footer.List": footer_exports.Footer.List,
      "Footer.ListItem": footer_exports.Footer.ListItem
    },
    title: "TEDI-Ready/Layout/Footer",
    parameters: {
      design: {
        type: "figma",
        url: "https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY?node-id=6459-181755&m=dev"
      },
      status: {
        type: [{ name: "breakpointSupport", url: "?path=/docs/helpers-usebreakpointprops--usebreakpointprops" }]
      },
      controls: {
        exclude: ["sm", "md", "lg", "xl", "xxl"]
      }
    }
  };
  var footer_stories_default = meta;
  var LogoPlaceholder = ({ compact = false }) => {
    const { mobileBreakpoint } = (0, import_react2.useContext)(FooterContext);
    const horizontal = (0, helpers_exports.isBreakpointBelow)((0, helpers_exports.useBreakpoint)(), mobileBreakpoint);
    const [width, height] = compact ? ["7rem", "2.5rem"] : horizontal ? ["9rem", "5.1875rem"] : ["4rem", "7rem"];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "span",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width,
          height,
          background: "var(--general-surface-primary)"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "span", modifiers: ["small", "italic"], color: "tertiary", children: "Logo" })
      }
    );
  };
  var FacebookIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", width: "40", height: "40", fill: "currentColor", "aria-hidden": "true", style: { display: "block" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854V15.47H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h3.328l-.532 3.469h-2.796v8.385C19.612 22.954 24 17.99 24 12z" }) });
  var InstagramIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", width: "40", height: "40", fill: "currentColor", "aria-hidden": "true", style: { display: "block" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" }) });
  var ContactLinks = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "tel:+3725555555", color: "inverted", children: "+372 555 5555" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "mailto:tedi@tehik.ee", color: "inverted", children: "tedi@tehik.ee" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "P\xE4rnu mnt. 132, 11317 Tallinn" }) })
  ] });
  var StandardSections = ({
    contactIcon = "call",
    firstOpen = false,
    showIcons = true,
    firstListProps,
    ...sectionProps
  }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      footer_exports.Footer.Section,
      {
        icon: showIcons ? "info" : void 0,
        heading: "Uuri l\xE4hemalt",
        defaultOpen: firstOpen,
        ...sectionProps,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { ...firstListProps, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Privaatsuspoliitika" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "K\xFCpsised" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Korduma kippuvad k\xFCsimused" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Karj\xE4\xE4riv\xF5imalused" }) })
        ] })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { icon: showIcons ? "share" : void 0, heading: "Sotsiaalmeedia ja uuendused", ...sectionProps, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Uudiskirja tellimine" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "https://x.com", color: "inverted", children: "J\xE4lgi meid Twitteris" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "https://www.facebook.com/TEHIK", color: "inverted", children: "J\xE4lgi meid Facebookis" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Liitu meie kogukonnaga" }) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { icon: showIcons ? contactIcon : void 0, heading: "Kontakt", ...sectionProps, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLinks, {}) })
  ] });
  var bottomLinks = [
    ["Facebook", "https://www.facebook.com/TEHIK"],
    ["Instagram", "https://www.instagram.com/nahtamatudkangelased/"],
    ["LinkedIn", "https://www.linkedin.com/showcase/tedi-disain/"]
  ].map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href, color: "inverted", underline: false, children: label }) }, label));
  var DeviceFrame = ({
    storyId,
    label,
    width,
    theme
  }) => {
    const ref = (0, import_react2.useRef)(null);
    const outerRef = (0, import_react2.useRef)(null);
    const [height, setHeight] = (0, import_react2.useState)(320);
    const [frameWidth, setFrameWidth] = (0, import_react2.useState)(width);
    (0, import_react2.useEffect)(() => {
      const iframe = ref.current;
      if (!iframe) return;
      let observer;
      let timer;
      let attempts = 0;
      const poll = () => {
        const footer = iframe.contentDocument?.querySelector('[data-name="footer"]');
        if (footer) {
          const body = iframe.contentDocument?.body;
          if (body) body.style.margin = "0";
          setHeight(footer.offsetHeight);
          observer = new ResizeObserver(() => setHeight(footer.offsetHeight));
          observer.observe(footer);
        } else if (attempts++ < 100) {
          timer = setTimeout(poll, 50);
        }
      };
      poll();
      return () => {
        if (timer) clearTimeout(timer);
        observer?.disconnect();
      };
    }, [storyId, theme]);
    (0, import_react2.useEffect)(() => {
      const el = outerRef.current;
      if (!el) return void 0;
      const update = () => setFrameWidth(Math.min(width, el.clientWidth));
      update();
      const observer = new ResizeObserver(update);
      observer.observe(el);
      return () => observer.disconnect();
    }, [width]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: outerRef, style: { flex: `0 1 ${width}px`, width: "100%", maxWidth: width, minWidth: 0 }, children: [
      label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h3", modifiers: "h5", color: "secondary", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { height, marginTop: "var(--layout-grid-gutters-16)", overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "iframe",
        {
          ref,
          title: label || `Jaluse eelvaade (${width} px)`,
          scrolling: "no",
          src: `iframe.html?id=${storyId}&viewMode=story&globals=theme:${theme}`,
          style: {
            display: "block",
            width: frameWidth,
            height,
            border: 0
          }
        }
      ) })
    ] });
  };
  var DEVICE_FRAME_SOURCE_ID = "tedi-ready-layout-footer--device-frame-source";
  var DEVICE_FRAME_SOURCE_ACCORDIONS_ID = "tedi-ready-layout-footer--device-frame-source-accordions";
  var DEVICE_FRAME_SOURCE_ACCORDIONS_OPEN_ID = "tedi-ready-layout-footer--device-frame-source-accordions-open";
  var Default = {
    argTypes: {
      ...subcomponentArgTypes(footer_exports.Footer.Body, { category: "Footer.Body", prefix: "body", include: ["columns"] }),
      ...subcomponentArgTypes(footer_exports.Footer.Section, {
        category: "Footer.Section",
        prefix: "section",
        include: ["collapsible", "defaultOpen", "headingLevel", "iconBreakpoint"]
      }),
      ...subcomponentArgTypes(footer_exports.Footer.List, {
        category: "Footer.List",
        prefix: "list",
        include: ["navigationLabel"]
      }),
      ...subcomponentArgTypes(footer_exports.Footer.Side, {
        category: "Footer.Side",
        prefix: "side",
        include: ["placement", "position"]
      })
    },
    args: {
      side__placement: "end"
    },
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { ...getPrimaryComponentProps(args), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { ...getSubcomponentProps(args, "body"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        StandardSections,
        {
          ...getSubcomponentProps(args, "section"),
          firstListProps: getSubcomponentProps(args, "list")
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { ...getSubcomponentProps(args, "side"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) })
    ] })
  };
  var DeviceSize = {
    parameters: { controls: { disable: true } },
    render: (_args, context) => {
      const theme = context.globals.theme ?? "default";
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(vertical_spacing_exports.VerticalSpacing, { size: 1.5, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h4", children: "Desktop" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceFrame, { storyId: DEVICE_FRAME_SOURCE_ID, width: 1138, theme }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h4", children: "Tablet" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceFrame, { storyId: DEVICE_FRAME_SOURCE_ID, width: 871, theme }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h4", children: "Mobile" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap align-items-start gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceFrame, { storyId: DEVICE_FRAME_SOURCE_ID, label: "Default", width: 360, theme }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            DeviceFrame,
            {
              storyId: DEVICE_FRAME_SOURCE_ACCORDIONS_ID,
              label: "Compact view, accordions",
              width: 360,
              theme
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            DeviceFrame,
            {
              storyId: DEVICE_FRAME_SOURCE_ACCORDIONS_OPEN_ID,
              label: "Compact view, accordions (open)",
              width: 360,
              theme
            }
          )
        ] })
      ] });
    }
  };
  var DeviceFrameFooter = ({ collapsible, firstOpen }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardSections, { collapsible, firstOpen }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) })
  ] });
  var deviceFrameSourceParams = { docs: { disable: true }, layout: "fullscreen" };
  var DeviceFrameSource = {
    tags: ["!dev", "!autodocs"],
    parameters: deviceFrameSourceParams,
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceFrameFooter, {})
  };
  var DeviceFrameSourceAccordions = {
    tags: ["!dev", "!autodocs"],
    parameters: deviceFrameSourceParams,
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceFrameFooter, { collapsible: true })
  };
  var DeviceFrameSourceAccordionsOpen = {
    tags: ["!dev", "!autodocs"],
    parameters: deviceFrameSourceParams,
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceFrameFooter, { collapsible: true, firstOpen: true })
  };
  var LogoFooter = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardSections, { contactIcon: "location_on" }) })
  ] });
  var LogoPosition = {
    parameters: { controls: { disable: true } },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { "aria-label": "Logo position examples", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(vertical_spacing_exports.VerticalSpacing, { size: 1.5, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h3", modifiers: "h4", children: "Right" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", position: "start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h3", modifiers: "h4", children: "Left" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "start", position: "start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }) })
    ] }) })
  };
  var BottomSections = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { icon: "info", heading: "Uuri l\xE4hemalt", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Privaatsuspoliitika" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "K\xFCpsised" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Korduma kippuvad k\xFCsimused" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Karj\xE4\xE4riv\xF5imalused" }) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { icon: "location_on", heading: "Kontakt", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLinks, {}) })
  ] });
  var WithBottomSection = {
    parameters: { controls: { disable: true } },
    render: (_args, context) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { "aria-label": "Footer bottom section examples", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(vertical_spacing_exports.VerticalSpacing, { size: 1, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSections, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Bottom, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.List, { children: bottomLinks }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSections, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Bottom, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.List, { separator: true, children: bottomLinks }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        DeviceFrame,
        {
          storyId: "tedi-ready-layout-footer--device-frame-source-bottom-section",
          label: "Mobile",
          width: 360,
          theme: context.globals.theme ?? "default"
        }
      )
    ] }) })
  };
  var DeviceFrameSourceBottomSection = {
    tags: ["!dev", "!autodocs"],
    parameters: deviceFrameSourceParams,
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSections, {}) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Bottom, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.List, { separator: true, children: [1, 2, 3, 4, 5, 6].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", underline: false, children: "Link" }) }, id)) }) })
    ] })
  };
  var ShowIcons = {
    parameters: { controls: { disable: true } },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { "aria-label": "Footer icon examples", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(vertical_spacing_exports.VerticalSpacing, { size: 1, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h3", modifiers: "h4", children: "With icons" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardSections, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "h3", modifiers: "h4", children: "Without icons" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardSections, { showIcons: false }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) })
      ] })
    ] }) })
  };
  var CustomContent = {
    parameters: { controls: { disable: true } },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { "aria-label": "Footer custom content examples", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(vertical_spacing_exports.VerticalSpacing, { size: 1.5, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.Body, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { icon: "call", heading: "Kontakt", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLinks, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex align-self-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "https://www.facebook.com/TEHIK", color: "inverted", "aria-label": "Facebook", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacebookIcon, {}) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "https://www.instagram.com/nahtamatudkangelased/", color: "inverted", "aria-label": "Instagram", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramIcon, {}) })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.Body, { columns: 4, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { heading: "Uuri l\xE4hemalt", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Privaatsuspoliitika" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "K\xFCpsised" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Korduma kippuvad k\xFCsimused" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { heading: "Sotsiaalmeedia", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "https://x.com", color: "inverted", children: "J\xE4lgi meid Twitteris" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "https://www.facebook.com/TEHIK", color: "inverted", children: "J\xE4lgi meid Facebookis" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Liitu meie kogukonnaga" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { heading: "Uudised", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.List, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Uudiskirja tellimine" }) }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { icon: "call", heading: "Kontakt", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLinks, {}) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Bottom, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, { compact: true }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.Body, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { heading: "Osale meie terviseuuringus", className: "align-self-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(text_exports.Text, { element: "p", color: "white", children: "Liitu meie uuringuga ja avasta uut enda tervise kohta!" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap align-items-start", style: { rowGap: "var(--layout-grid-gutters-16)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "img",
            {
              src: "data:image/png;base64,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",
              alt: "",
              style: { flexShrink: 0, width: "4.75rem", height: "4.75rem", objectFit: "cover", borderRadius: "50%" }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { heading: "Kontakt", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLinks, {}) })
        ] })
      ] }) })
    ] }) })
  };
  var WithResponsivePlacement = {
    parameters: { controls: { disable: true } },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { mobileBreakpoint: "lg", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Side, { placement: "end", lg: { placement: "start" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoPlaceholder, {}) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Body, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardSections, {}) })
    ] })
  };
  var MaxWidthAndColumns = {
    parameters: { controls: { disable: true } },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer, { maxWidth: 1280, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.Body, { columns: 2, lg: { columns: 4 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardSections, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Section, { icon: "local_library", heading: "Uudised", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Pressiteated" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", children: "Blogi" }) })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.Bottom, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(footer_exports.Footer.List, { separator: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", underline: false, children: "Privaatsuspoliitika" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", underline: false, children: "K\xFCpsised" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(footer_exports.Footer.ListItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(link_default, { href: "#", color: "inverted", underline: false, children: "Ligip\xE4\xE4setavus" }) })
      ] }) })
    ] })
  };

  // tedi-compose:compose.tsx
  init_define_import_meta_env();
  init_define_process_env();
  var React = __toESM(require_react());
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  function compose(stories, key, globalDefaults, backgrounds) {
    const meta2 = stories.default ?? {};
    const story = stories[key];
    const args = { ...meta2.args ?? {}, ...story?.args ?? {} };
    const argTypes = { ...meta2.argTypes ?? {}, ...story?.argTypes ?? {} };
    for (const name of Object.keys(args)) {
      const mapping = argTypes[name]?.mapping;
      if (mapping && typeof mapping === "object" && args[name] in mapping) args[name] = mapping[args[name]];
    }
    const title = typeof meta2.title === "string" ? meta2.title : "";
    const context = {
      args,
      name: key,
      title,
      kind: title,
      id: "",
      componentId: "",
      globals: { ...globalDefaults, ...meta2.globals ?? {}, ...story?.globals ?? {} },
      viewMode: "story",
      parameters: { ...meta2.parameters ?? {}, ...story?.parameters ?? {} }
    };
    let render = null;
    if (typeof story?.render === "function") render = () => story.render(args, context);
    else if (typeof story === "function") render = () => story(args, context);
    else if (typeof meta2.render === "function") render = () => meta2.render(args, context);
    else {
      const Component = story?.component ?? meta2.component;
      if (Component) render = () => React.createElement(Component, args);
    }
    if (!render) return () => null;
    const decorators = [].concat(story?.decorators ?? []).concat(meta2.decorators ?? []);
    const decorated = decorators.reduce(
      (inner, decorator) => () => decorator(inner, context) ?? inner(),
      render
    );
    const background = backgrounds[context.globals.backgrounds?.value];
    const Story = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: decorated() });
    if (!background) return Story;
    return () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { background }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Story, {}) });
  }

  // Footer.preview.tsx
  var G = { "theme": "default" };
  var B = { "default": "var(--general-surface-primary)", "inverted": "var(--general-surface-inverted-primary)", "brand": "var(--general-surface-brand-primary)" };
  var Default2 = compose(footer_stories_exports, "Default", G, B);
  var DeviceFrameSource2 = compose(footer_stories_exports, "DeviceFrameSource", G, B);
  var DeviceFrameSourceAccordions2 = compose(footer_stories_exports, "DeviceFrameSourceAccordions", G, B);
  var DeviceFrameSourceAccordionsOpen2 = compose(footer_stories_exports, "DeviceFrameSourceAccordionsOpen", G, B);
  var WithBottomSection2 = compose(footer_stories_exports, "WithBottomSection", G, B);
  var DeviceFrameSourceBottomSection2 = compose(footer_stories_exports, "DeviceFrameSourceBottomSection", G, B);
  var ShowIcons2 = compose(footer_stories_exports, "ShowIcons", G, B);
  var CustomContent2 = compose(footer_stories_exports, "CustomContent", G, B);
  var WithResponsivePlacement2 = compose(footer_stories_exports, "WithResponsivePlacement", G, B);
  var MaxWidthAndColumns2 = compose(footer_stories_exports, "MaxWidthAndColumns", G, B);
  return __toCommonJS(Footer_preview_exports);
})();

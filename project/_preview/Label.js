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

  // react-global:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "react-global:react/jsx-runtime"(exports, module) {
      init_define_import_meta_env();
      init_define_process_env();
      var R = window.React;
      function jsx4(type, props, key) {
        return R.createElement(type, key === void 0 ? props : Object.assign({}, props, { key }));
      }
      module.exports = { jsx: jsx4, jsxs: jsx4, jsxDEV: jsx4, Fragment: R.Fragment };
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

  // Label.preview.tsx
  var Label_preview_exports = {};
  __export(Label_preview_exports, {
    Default: () => Default2,
    DefaultBold: () => DefaultBold2,
    DefaultSmall: () => DefaultSmall2,
    DefaultSmallBold: () => DefaultSmallBold2,
    InfoButtonStory: () => InfoButtonStory2,
    Required: () => Required2,
    RequiredBold: () => RequiredBold2,
    VisualTest: () => VisualTest2,
    VisuallyHidden: () => VisuallyHidden2
  });
  init_define_import_meta_env();
  init_define_process_env();

  // src/tedi/components/content/label/label.stories.tsx
  var label_stories_exports = {};
  __export(label_stories_exports, {
    Default: () => Default,
    DefaultBold: () => DefaultBold,
    DefaultSmall: () => DefaultSmall,
    DefaultSmallBold: () => DefaultSmallBold,
    InfoButtonStory: () => InfoButtonStory,
    Required: () => Required,
    RequiredBold: () => RequiredBold,
    VisualTest: () => VisualTest,
    VisuallyHidden: () => VisuallyHidden,
    default: () => label_stories_default
  });
  init_define_import_meta_env();
  init_define_process_env();

  // .storybook/visual-test-story.tsx
  init_define_import_meta_env();
  init_define_process_env();
  var import_react = __toESM(require_react(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var VISUAL_TEST_VIEWPORTS = [375, 1200];
  var VisualTestStory = ({ story, component, props }) => {
    const args = { ...story.args };
    if (story.render) {
      const node = story.render(args, {});
      if (!props) {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: node });
      }
      if (!(0, import_react.isValidElement)(node)) {
        throw new Error("VisualTestStory: `props` needs a story whose `render` returns a single element.");
      }
      return (0, import_react.cloneElement)(node, props);
    }
    if (component) {
      return (0, import_react.createElement)(component, { ...args, ...props });
    }
    throw new Error("VisualTestStory: the story has no `render`; pass the `component` to render its args with.");
  };

  // tedi:src/tedi/components/base/typography/text/text.tsx
  var text_exports = {};
  __export(text_exports, {
    default: () => text_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(text_exports, __toESM(require_tedi_namespace()));
  var ns = window.Tedi;
  var text_default = ns["Text"] ?? ns;

  // tedi:src/tedi/components/form/field/field.tsx
  var field_exports = {};
  __export(field_exports, {
    default: () => field_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(field_exports, __toESM(require_tedi_namespace()));
  var ns2 = window.Tedi;
  var field_default = ns2["Field"] ?? ns2;

  // src/tedi/components/layout/grid/index.ts
  var grid_exports = {};
  init_define_import_meta_env();
  init_define_process_env();

  // tedi:src/tedi/components/layout/grid/row.tsx
  var row_exports = {};
  __export(row_exports, {
    default: () => row_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(row_exports, __toESM(require_tedi_namespace()));
  var ns3 = window.Tedi;
  var row_default = ns3["Row"] ?? ns3;

  // src/tedi/components/layout/grid/index.ts
  __reExport(grid_exports, row_exports);

  // tedi:src/tedi/components/layout/grid/col.tsx
  var col_exports = {};
  __export(col_exports, {
    default: () => col_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(col_exports, __toESM(require_tedi_namespace()));
  var ns4 = window.Tedi;
  var col_default = ns4["Col"] ?? ns4;

  // src/tedi/components/layout/grid/index.ts
  __reExport(grid_exports, col_exports);

  // tedi:src/tedi/components/layout/vertical-spacing/index.ts
  var vertical_spacing_exports = {};
  __export(vertical_spacing_exports, {
    default: () => vertical_spacing_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(vertical_spacing_exports, __toESM(require_tedi_namespace()));
  var ns5 = window.Tedi;
  var vertical_spacing_default = ns5["VerticalSpacing"] ?? ns5;

  // tedi:src/tedi/components/content/label/label.tsx
  var label_exports = {};
  __export(label_exports, {
    default: () => label_default
  });
  init_define_import_meta_env();
  init_define_process_env();
  __reExport(label_exports, __toESM(require_tedi_namespace()));
  var ns6 = window.Tedi;
  var label_default = ns6["Label"] ?? ns6;

  // src/tedi/components/content/label/label.stories.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var meta = {
    component: label_exports.Label,
    title: "TEDI-Ready/Content/Label",
    argTypes: {
      tooltip: { control: false }
    },
    parameters: {
      chromatic: { disableSnapshot: true },
      status: {
        type: [{ name: "breakpointSupport", url: "?path=/docs/helpers-usebreakpointprops--usebreakpointprops" }]
      },
      controls: {
        exclude: ["sm", "md", "lg", "xl", "xxl"]
      },
      design: {
        type: "figma",
        url: "https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-(work-in-progress)?node-id=5797-117046&m=dev"
      }
    }
  };
  var label_stories_default = meta;
  var Template = (args) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(label_exports.Label, { ...args });
  var Default = {
    render: Template,
    args: {
      children: "Toimeaine"
    }
  };
  var Required = {
    render: Template,
    name: "Required field",
    args: {
      children: "Toimeaine",
      required: true
    }
  };
  var DefaultBold = {
    render: Template,
    name: "Bold",
    args: {
      children: "Toimeaine",
      isBold: true
    }
  };
  var RequiredBold = {
    render: Template,
    name: "Bold Required field",
    args: {
      children: "Toimeaine",
      required: true,
      isBold: true
    }
  };
  var InfoButtonStory = {
    render: Template,
    args: {
      children: "Toimeaine",
      required: true,
      tooltip: "Lisainfo"
    }
  };
  var DefaultSmall = {
    render: Template,
    args: {
      children: "Toimeaine",
      isSmall: true
    }
  };
  var DefaultSmallBold = {
    render: Template,
    args: {
      children: "Toimeaine",
      isBold: true,
      isSmall: true
    }
  };
  var VisuallyHidden = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(grid_exports.Row, { cols: 3, children: [
    { caption: "Visible", visuallyHidden: false },
    { caption: 'visuallyHidden: "reserve-space"', visuallyHidden: "reserve-space" },
    { caption: "visuallyHidden: true", visuallyHidden: true }
  ].map(({ caption, visuallyHidden }, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(grid_exports.Col, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(text_exports.Text, { element: "p", modifiers: "bold", children: caption }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(label_exports.Label, { htmlFor: `visually-hidden-${index}`, visuallyHidden, children: "Toimeaine" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(field_exports.Field, { id: `visually-hidden-${index}` })
  ] }, caption)) });
  var visualTestVariants = [
    { label: "Default", story: Default },
    { label: "Required field", story: Required },
    { label: "Bold", story: DefaultBold },
    { label: "Bold required field", story: RequiredBold },
    { label: "Info button", story: InfoButtonStory },
    { label: "Small", story: DefaultSmall },
    { label: "Small bold", story: DefaultSmallBold },
    { label: "Visually hidden", story: { render: VisuallyHidden } }
  ];
  var VisualTest = {
    tags: ["!dev", "!autodocs"],
    parameters: { chromatic: { disableSnapshot: false, viewports: VISUAL_TEST_VIEWPORTS } },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(vertical_spacing_exports.VerticalSpacing, { size: 1, children: visualTestVariants.map(({ label, story }) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(vertical_spacing_exports.VerticalSpacing, { size: 0.25, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(text_exports.Text, { modifiers: "bold", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(VisualTestStory, { story })
    ] }, label)) })
  };

  // tedi-compose:compose.tsx
  init_define_import_meta_env();
  init_define_process_env();
  var React = __toESM(require_react());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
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
    const Story = () => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children: decorated() });
    if (!background) return Story;
    return () => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { background }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Story, {}) });
  }

  // Label.preview.tsx
  var G = { "theme": "default" };
  var B = { "default": "var(--general-surface-primary)", "inverted": "var(--general-surface-inverted-primary)", "brand": "var(--general-surface-brand-primary)" };
  var Default2 = compose(label_stories_exports, "Default", G, B);
  var Required2 = compose(label_stories_exports, "Required", G, B);
  var DefaultBold2 = compose(label_stories_exports, "DefaultBold", G, B);
  var RequiredBold2 = compose(label_stories_exports, "RequiredBold", G, B);
  var InfoButtonStory2 = compose(label_stories_exports, "InfoButtonStory", G, B);
  var DefaultSmall2 = compose(label_stories_exports, "DefaultSmall", G, B);
  var DefaultSmallBold2 = compose(label_stories_exports, "DefaultSmallBold", G, B);
  var VisuallyHidden2 = compose(label_stories_exports, "VisuallyHidden", G, B);
  var VisualTest2 = compose(label_stories_exports, "VisualTest", G, B);
  return __toCommonJS(Label_preview_exports);
})();

System.config({
  baseURL: "./",
  defaultJSExtensions: true,
  transpiler: "babel",
  babelOptions: {
    "optional": [
      "runtime",
      "optimisation.modules.system"
    ]
  },
  paths: {
    "npm:*": "node_modules/*",
    "hlog": "src/sm_client/scripts/hiram-logger.js"
  },

  map: {
  }
});

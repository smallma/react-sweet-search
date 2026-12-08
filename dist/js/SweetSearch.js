var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// app/components/SweetSearch.js
var SweetSearch_exports = {};
__export(SweetSearch_exports, {
  default: () => SweetSearch_default
});
module.exports = __toCommonJS(SweetSearch_exports);
var import_react = __toESM(require("react"));
var import_classnames = __toESM(require("classnames"));
var import_create_react_class = __toESM(require("create-react-class"));
var import_fa = require("react-icons/fa");
var import_react_loading = __toESM(require("react-loading"));
var SweetSearch_default = (0, import_create_react_class.default)({
  getInitialState() {
    return {
      isInputActive: false,
      isInputReady: false,
      isBtnSearchClick: false,
      isBtnSearchReady: false,
      isDisableIconSearch: false,
      isDisableIconLoading: true
    };
  },
  componentWillMount() {
    if (typeof this.props.cancel === "function") {
      this.props.cancel(this._endSearch);
    }
  },
  // Show Search
  _showSearch: function() {
    const that = this;
    console.log("handleClick: enable input");
    this.setState({
      isBtnSearchClick: true
    });
    setTimeout(function() {
      that.setState({
        isInputActive: true
      });
    }, 600);
    setTimeout(function() {
      that.setState({
        isInputReady: true,
        isBtnSearchClick: false,
        isBtnSearchReady: true
      });
    }, 750);
  },
  // End Search
  _endSearch: function() {
    const that = this;
    const inputDom = this.searchInput;
    this.setState({
      isInputActive: false,
      isInputReady: false,
      isBtnSearchClick: true,
      isBtnSearchReady: false,
      isDisableIconSearch: false,
      isDisableIconLoading: true
    });
    setTimeout(function() {
      inputDom.value = "";
      that.setState({
        isBtnSearchClick: false
        // isBtnSearchReady: false,
      });
    }, 600);
  },
  _handleSearch: function() {
    const that = this;
    const inputDom = this.searchInput;
    const inputValue = inputDom.value;
    this.setState({
      isBtnSearchClick: true,
      isBtnSearchReady: true
    });
    setTimeout(function() {
      that.setState({
        isBtnSearchClick: false,
        isDisableIconSearch: true,
        isDisableIconLoading: false
      });
    }, 250);
    if (typeof this.props.search === "function") {
      this.props.search(inputValue, this._endSearch);
    } else {
      console.error("Props search is not a function");
    }
  },
  _clickEvents: function() {
    if (this.state.isInputReady) {
      this._handleSearch();
      return;
    }
    this._showSearch.apply(this);
    this.searchInput.focus();
  },
  _handleClick: function() {
    this._clickEvents();
  },
  _handleKeyPress: function(e) {
    if (e.key === "Enter") {
      console.log("Submit by Enter");
      this._clickEvents();
    }
  },
  render: function() {
    let inputClass = (0, import_classnames.default)({ "active": this.state.isInputActive, "ready": this.state.isInputReady });
    let btnClass = (0, import_classnames.default)("btn__search", { "click": this.state.isBtnSearchClick, "ready": this.state.isBtnSearchReady });
    let iconSearchClass = (0, import_classnames.default)("icon__search", { "disable": this.state.isDisableIconSearch });
    let iconLoadingClass = (0, import_classnames.default)("icon__loading", { "disable": this.state.isDisableIconLoading });
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "sweet__search" }, /* @__PURE__ */ import_react.default.createElement("input", { ref: (element) => {
      this.searchInput = element;
    }, className: inputClass, type: "text", name: "search", onKeyPress: this._handleKeyPress }), /* @__PURE__ */ import_react.default.createElement("div", { className: btnClass, onClick: this._handleClick }, /* @__PURE__ */ import_react.default.createElement(import_fa.FaSearch, { className: iconSearchClass, color: "#e3e3e3" }), /* @__PURE__ */ import_react.default.createElement("div", { className: iconLoadingClass }, /* @__PURE__ */ import_react.default.createElement(import_react_loading.default, { type: "spinningBubbles", width: "33px" }))));
  }
});

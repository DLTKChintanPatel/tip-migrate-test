// LINT_TAG 3F966CE7AB76D096EC31B5B44CD3A928C866D87462641E13BA947FD8F3A532C9
'use strict';
import template from './mdCategoryFormView.html-modified.js';
import controller from './mdCategoryFormView.controller';

let mdCategoryFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default mdCategoryFormViewComponent;

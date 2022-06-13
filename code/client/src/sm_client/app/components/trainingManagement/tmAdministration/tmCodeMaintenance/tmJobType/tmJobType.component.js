// LINT_TAG 94318142B7F9A0C1BC771DB5539EC38B87FFDAF67E796253F60A13B0DE12BCC7
'use strict';
import template from './mdCategory.html-modified.js';
import controller from './mdCategory.controller';

let mdCategoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default mdCategoryComponent;
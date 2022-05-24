// LINT_TAG 4F3EA4140347F9EA6DB80229C13675147C71A3E9E491E6BAC5395A34F157412D
'use strict';
import template from './programCodeFormView.html-modified.js';
import controller from './programCodeFormView.controller';

let programCodeFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programCodeFormViewComponent;

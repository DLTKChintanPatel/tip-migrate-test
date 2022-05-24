// LINT_TAG 82FAD91C49EDF6942905E105145A2C0C2C1E912A4A7CC6DB459064E19EFE5960
'use strict';
import template from './ipSkipLotFormView.html-modified.js';
import controller from './ipSkipLotFormView.controller';

let ipSkipLotFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipSkipLotFormViewComponent;

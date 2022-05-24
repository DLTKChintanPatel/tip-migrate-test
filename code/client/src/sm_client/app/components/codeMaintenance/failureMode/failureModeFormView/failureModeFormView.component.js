// LINT_TAG C51AB2ED47EB5CA789C39FD06753A4EA274A9B7FB4AD13271D63F0A463994B1
'use strict';
import template from './failureModeFormView.html-modified.js';
import controller from './failureModeFormView.controller';

let failureModeFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default failureModeFormViewComponent;

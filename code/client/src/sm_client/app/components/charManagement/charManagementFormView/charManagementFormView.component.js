// LINT_TAG 3C949BF7A8EFA96A50BF733C0B4B90748B13DDAB2072C18A4D744620B0D10A26
'use strict';
import template from './charManagementFormView.html-modified.js';
import controller from './charManagementFormView.controller';

let charManagementFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default charManagementFormViewComponent;

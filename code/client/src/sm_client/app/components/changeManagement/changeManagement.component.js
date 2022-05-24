// LINT_TAG 1790238A4F8F08F4A3AB787E515DC5DEB2D46D06029CF4FACB4470A08821E0BB
'use strict';
import template from './changeManagement.html-modified.js';
import controller from './changeManagementState.controller';

let changeManagementComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default changeManagementComponent;
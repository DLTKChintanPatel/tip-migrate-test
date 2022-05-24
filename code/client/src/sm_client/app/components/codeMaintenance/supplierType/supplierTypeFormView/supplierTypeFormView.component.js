// LINT_TAG D3D25143741804771E96E6C549A7C6513B383F42938EEE3FD3991B07467E646B
'use strict';
import template from './supplierTypeFormView.html-modified.js';
import controller from './supplierTypeFormView.controller';

let supplierTypeFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default supplierTypeFormViewComponent;

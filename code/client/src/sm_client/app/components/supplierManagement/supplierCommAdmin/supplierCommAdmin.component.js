// LINT_TAG C85083460FF3AB94CEDB04BD599BE2DFA2A15DDEE1411613DF7B9227A7457E74
'use strict';
import template from './supplierCommAdmin.html-modified.js';
import controller from './supplierCommAdminState.controller';

let supplierCommAdminComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default supplierCommAdminComponent;
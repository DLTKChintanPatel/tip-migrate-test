// LINT_TAG 45F35EEA8D277C7AC135CAC41A22CFEB82DA970381DBF6218292ADB804BE6670
'use strict';
import template from './testInspectCreate.html-modified.js';
import controller from './testinspectcreate.controller';

let testInspectCreateComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            false,
        "bindToController": false
    };
};

export default testInspectCreateComponent;

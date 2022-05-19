// LINT_TAG 9680A18E1F5973BFE1D3DF0332212AC1F45B5F57755A3FE5456577AA272BDFBB
'use strict';
import template from './supplierType.html-modified.js';
import controller from './supplierType.controller';

let supplierTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default supplierTypeComponent;
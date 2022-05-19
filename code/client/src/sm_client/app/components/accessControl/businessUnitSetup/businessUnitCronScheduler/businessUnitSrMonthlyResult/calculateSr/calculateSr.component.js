// LINT_TAG 48A20E9826CD21A32D47C6274A3725ABEFBA3042CB75EF99D12978D70CB67F31
'use strict';

import template from './calculateSr.html-modified.js';
import controller from './calculateSr.controller';

let CalculateSrComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default CalculateSrComponent;
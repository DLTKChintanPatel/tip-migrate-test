// LINT_TAG D4A7044D60658009F6B4043D1001DC41A1232D21D99D2A74FE9002C89B71AD60
'use strict';
import template from './businessUnitRiRoutings.html-modified.js';
import controller from './businessUnitRiRoutingsState.controller';

let businessUnitRiRoutingsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitRiRoutingsComponent;

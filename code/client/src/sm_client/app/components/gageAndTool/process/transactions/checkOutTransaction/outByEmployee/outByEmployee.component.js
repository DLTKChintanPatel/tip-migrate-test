// LINT_TAG D9E0D72804BAB42F307D167D2ACF91D4FFC2C024111AC975964271048A6095DD
'use strict';
import template from './outByEmployee.html-modified.js';
import controller from './outByEmployee.controller';

let outByEmployee = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default outByEmployee;

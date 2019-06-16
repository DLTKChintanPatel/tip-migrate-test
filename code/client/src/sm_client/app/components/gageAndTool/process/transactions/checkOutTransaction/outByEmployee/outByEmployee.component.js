// LINT_TAG 10F41F8BC02AA863A2A2B3BA8DB470ADB23DA00B3AD4E1545BDC23EDE0938D06
'use strict';
import template from './outByEmployee.html!text';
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

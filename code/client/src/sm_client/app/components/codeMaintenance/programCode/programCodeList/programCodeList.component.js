// LINT_TAG 536D941EED7136527AF01F8BA61F4E784435D804D0F96494ABC1D9BB8FC7DCCB
'use strict';
import template from './programCodeList.html-modified.js';
import controller from './programCodeList.controller';

let programCodeListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programCodeListComponent;

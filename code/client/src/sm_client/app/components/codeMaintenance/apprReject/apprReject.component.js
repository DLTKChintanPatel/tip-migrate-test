// LINT_TAG 812B9B3258859475DEDE6EDD00E49BE56E696AA8FF0E62BE778E05C6625ADDA9
'use strict';
import template from './apprReject.html-modified.js';
import controller from './apprReject.controller';

let apprRejectComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apprRejectComponent;
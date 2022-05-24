// LINT_TAG 6C97888B971425F2BACEED779D76F7C5913637CBE54C718552ADF485BAA49B3B
'use strict';
import template from './tmSetup.html-modified.js';
import controller from './tmSetup.controller';

let tmSetupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tmSetupComponent;
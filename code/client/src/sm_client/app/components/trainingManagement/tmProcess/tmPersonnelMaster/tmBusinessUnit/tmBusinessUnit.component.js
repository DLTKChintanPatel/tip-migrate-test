// LINT_TAG 84A5B0D05FA910EA0CA702858FEDA323C973EC09873CB3CEB92588C67322E7EB
'use strict';
import template from './tmBusinessUnit.html-modified.js';
import controller from './tmBusinessUnit.controller';

let tmBusinessUnitComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tmBusinessUnitComponent;

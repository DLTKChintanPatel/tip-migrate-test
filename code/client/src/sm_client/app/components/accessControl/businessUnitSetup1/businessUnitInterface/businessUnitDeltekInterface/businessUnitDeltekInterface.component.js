// LINT_TAG BC785DED831A0DFE9F37E4749BF55D9AD2E3C0409A6D9F90F4DF4DE4D27F98E7
'use strict';
import template from './businessUnitDeltekInterface.html-modified.js';
import controller from './businessUnitDeltekInterface.controller';

let businessUnitDeltekInterfaceComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitDeltekInterfaceComponent;
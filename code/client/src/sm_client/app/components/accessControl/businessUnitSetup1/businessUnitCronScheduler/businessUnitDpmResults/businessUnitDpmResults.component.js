// LINT_TAG ADA129F2C8A4D663EA22AFD52D13D118BBCEBA10D0AA0AD18549AED569A89DC8
'use strict';
import template from './businessUnitDpmResults.html-modified.js';
import controller from './businessUnitDpmResultsState.controller';

let businessUnitDpmResultsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitDpmResultsComponent;
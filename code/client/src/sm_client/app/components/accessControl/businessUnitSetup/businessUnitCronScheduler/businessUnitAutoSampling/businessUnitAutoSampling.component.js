// LINT_TAG ACCAF436B31A52B823D86884CF60A4192E35310BDED020A91C1CF1100BC27679
'use strict';
import template from './businessUnitAutoSampling.html-modified.js';
import controller from './businessUnitAutoSamplingState.controller';

let businessUnitAutoSamplingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitAutoSamplingComponent;

// LINT_TAG 9896FA13A92154437D0FDE036D3F2F09B1460D65E118F3071BAE88ABDCC200C2
'use strict';
import template from './businessUnitLetterDistribution.html-modified.js';
import controller from './businessUnitLetterDistributionState.controller';

let businessUnitLetterDistributionComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitLetterDistributionComponent;
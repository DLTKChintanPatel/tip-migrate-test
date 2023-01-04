// LINT_TAG E6940D36033D71D25F1AC69319709488927BA2E739ABA49F40F29ED4EE9A77A2
'use strict';
import template from './fmeIdentification.html-modified.js';
import controller from './fmeIdentification.controller';

let fmeIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeIdentificationComponent;

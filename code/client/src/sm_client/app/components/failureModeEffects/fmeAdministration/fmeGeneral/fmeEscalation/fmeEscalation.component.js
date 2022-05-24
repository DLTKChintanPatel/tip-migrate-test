// LINT_TAG 487318A10F1AE6FBE9B1DA8FCD250644E30AA216F8A1B8357E9E0B2011D25DBF
'use strict';
import template from './fmeEscalation.html-modified.js';
import controller from './fmeEscalationState.controller';

let fmeEscalationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeEscalationComponent;
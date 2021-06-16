// LINT_TAG 3D5C021E35A865F917DCDCE2D586B133DC8F8E7248D9231CB92200AA19239110
'use strict';
import template from './rskEscalation.html!text';
import controller from './rskEscalationState.controller';

let rskEscalationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskEscalationComponent;
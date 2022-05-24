// LINT_TAG 736B5670B83A5FBBD375E719A3467EAC01CF3D07D34DCAF050E7BEE46E97327
'use strict';
import template from './rskEscalation.html-modified.js';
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
// LINT_TAG 41910DD1EF11B473E640C2170C8AE690F2D3A5B1C95FF17E259C3B48970F0E03
'use strict';
import template from './fmeTaskPlanTemplate.html!text';
import controller from './fmeTaskPlanTemplateState.controller';

let fmeTaskPlanTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTaskPlanTemplateComponent;
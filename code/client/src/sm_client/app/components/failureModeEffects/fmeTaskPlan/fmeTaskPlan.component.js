// LINT_TAG 9348BB907F99C3BFED7A5AF1AA895F21F2A67F19B1FDAE62ECD46106BD1A5BAD
'use strict';
import template from './fmeTaskPlan.html-modified.js';
import controller from './fmeTaskPlan.controller';

let fmeTaskPlanComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTaskPlanComponent;
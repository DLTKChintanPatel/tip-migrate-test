// LINT_TAG 9348BB907F99C3BFED7A5AF1AA895F21F2A67F19B1FDAE62ECD46106BD1A5BAD
'use strict';
import template from './rskTaskPlan.html!text';
import controller from './rskTaskPlan.controller';

let rskTaskPlanComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTaskPlanComponent;
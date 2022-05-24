// LINT_TAG F69A38B9884B695867E9242961BE0D0810F82E7397528FCFCF84A3A71B7892D6
'use strict';
import template from './rskTaskPlan.html-modified.js';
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
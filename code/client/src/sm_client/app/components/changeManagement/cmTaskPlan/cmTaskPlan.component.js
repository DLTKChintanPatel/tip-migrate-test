// LINT_TAG 241A201A3F39387C2A5061FF44A08D767D07282487A7C98488DE87DC49639E90
'use strict';
import template from './cmTaskPlan.html-modified.js';
import controller from './cmTaskPlan.controller';

let cmTaskPlanComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTaskPlanComponent;
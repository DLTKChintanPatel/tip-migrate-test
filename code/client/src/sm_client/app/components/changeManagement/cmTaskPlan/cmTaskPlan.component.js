// LINT_TAG 68CF7C450214903A0D8F68DBD15230D2AA2D8CB9078F689A93A38C3E5D733C5B
'use strict';
import template from './cmTaskPlan.html!text';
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
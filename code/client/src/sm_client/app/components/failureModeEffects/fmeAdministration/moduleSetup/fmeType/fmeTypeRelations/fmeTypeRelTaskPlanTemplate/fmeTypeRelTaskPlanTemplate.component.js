// LINT_TAG E6BDF0E144A559247D8A723695A2B9BD69982702A9DE7DB2D61B7D7157E9D867
'use strict';

import template from './fmeTypeRelTaskPlanTemplate.html!text';
import controller from './fmeTypeRelTaskPlanTemplate.controller';

let fmeTypeRelTaskPlanTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeRelTaskPlanTemplateComponent;
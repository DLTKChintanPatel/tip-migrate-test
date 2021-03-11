// LINT_TAG BEC6384F2CD1C6C18A475124CB22110D6F0A074492E6AC1AB8F3FDD344CEFC1F
'use strict';

import template from './fmeTaskPlanTemplateQuery.html!text';
import controller from './fmeTaskPlanTemplateQuery.controller';

let fmeTaskPlanTemplateQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTaskPlanTemplateQueryComponent;
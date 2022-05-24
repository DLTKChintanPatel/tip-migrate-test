// LINT_TAG 58126E24E8FC50F87BE06A3002B273E38CDD838C61E1AFC0FF31C5FD97F73996
'use strict';

import template from './apqTypeRelTaskPlanTemplate.html-modified.js';
import controller from './apqTypeRelTaskPlanTemplate.controller';

let apqTypeRelTaskPlanTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTypeRelTaskPlanTemplateComponent;
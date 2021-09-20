// LINT_TAG 58126E24E8FC50F87BE06A3002B273E38CDD838C61E1AFC0FF31C5FD97F73996
'use strict';

import template from './cmTypeRelTaskPlanTemplate.html!text';
import controller from './cmTypeRelTaskPlanTemplate.controller';

let cmTypeRelTaskPlanTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeRelTaskPlanTemplateComponent;
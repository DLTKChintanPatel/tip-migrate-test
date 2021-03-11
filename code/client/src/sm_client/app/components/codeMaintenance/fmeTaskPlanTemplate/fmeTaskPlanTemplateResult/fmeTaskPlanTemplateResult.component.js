// LINT_TAG DE59588DEE18ABCC608BB9F0F48C8703B06336EF0EA72DEC380682A985A869B
'use strict';

import template from './fmeTaskPlanTemplateResult.html!text';
import controller from './fmeTaskPlanTemplateResult.controller';

let fmeTaskPlanTemplateResultComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTaskPlanTemplateResultComponent;
// LINT_TAG 8C13265B819A5CAAA1B59AAE00C76DE0C1345200BE970D2426AA38F410DD6DE8
'use strict';
import template from './ncTaskPlanTemplate.html!text';
import controller from './ncTaskPlanTemplateState.controller';

let ncTaskPlanTemplateComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncTaskPlanTemplateComponent;
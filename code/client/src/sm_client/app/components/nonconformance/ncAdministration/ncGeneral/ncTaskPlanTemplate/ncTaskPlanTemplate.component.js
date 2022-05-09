'use strict';
import template from './ncTaskPlanTemplate.html';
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
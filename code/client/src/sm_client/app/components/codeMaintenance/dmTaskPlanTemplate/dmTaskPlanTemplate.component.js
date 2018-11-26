'use strict';
import template from './dmTaskPlanTemplate.html!text';
import controller from './dmTaskPlanTemplateState.controller';

let dmTaskPlanTemplateComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default dmTaskPlanTemplateComponent;
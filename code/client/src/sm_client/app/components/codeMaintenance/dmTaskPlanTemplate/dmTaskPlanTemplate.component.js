// LINT_TAG BA4F0BEADD35F8C6B9CAE2718FB90BC2CF078406E3895D600C8EB9F41DD30718
'use strict';
import template from './dmTaskPlanTemplate.html-modified.js';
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
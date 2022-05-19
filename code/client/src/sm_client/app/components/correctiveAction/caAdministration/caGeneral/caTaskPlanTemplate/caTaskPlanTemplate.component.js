// LINT_TAG EFF6317ACE5AEFE9749C4CA210E7B791B66870C35286BE06B5BF6B7D91E0A375
'use strict';
import template from './caTaskPlanTemplate.html-modified.js';
import controller from './caTaskPlanTemplateState.controller';

let caTaskPlanTemplateComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caTaskPlanTemplateComponent;

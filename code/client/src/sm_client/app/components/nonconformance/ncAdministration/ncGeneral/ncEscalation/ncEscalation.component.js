// LINT_TAG 7610A2E858D6D33E7D83236203E786415ABFE35E855177371DBB268DF15F976E
'use strict';
import template from './ncEscalation.html!text';
import controller from './ncEscalationState.controller';

let ncEscalationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncEscalationComponent;
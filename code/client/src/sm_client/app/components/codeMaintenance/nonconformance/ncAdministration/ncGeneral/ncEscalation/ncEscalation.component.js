// LINT_TAG 478EC0F6BB28CA085FAB631C0C3F281D25B6D8E1501835B5CDBDFFF4C9E214C3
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
// LINT_TAG 53F1C953FFCBC465142F7D5F00C64127714404C00B2784353683C02D44FA8D23
'use strict';
import template from './programToProjectRelation.html!text';
import controller from './programToProjectRelationState.controller';

let programToProjectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programToProjectRelationComponent;
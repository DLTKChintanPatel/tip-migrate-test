// LINT_TAG B1AA03072CE12CDD6076BC032006F9231587D69B4E489A2E9767E0EBB2E2C26
'use strict';
import template from './contractToLocationRelation.html!text';
import controller from './contractToLocationRelationState.controller';

let contractToLocationRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default contractToLocationRelationComponent;
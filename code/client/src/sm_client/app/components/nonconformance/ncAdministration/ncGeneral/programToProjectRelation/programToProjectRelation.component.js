// LINT_TAG 3A1925D2757DC1D5B8E80377287E5261D562A0F1FBFC3C466EE769B212FD25E3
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
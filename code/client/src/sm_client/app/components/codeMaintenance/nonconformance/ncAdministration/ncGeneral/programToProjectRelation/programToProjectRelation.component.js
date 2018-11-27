// LINT_TAG 531ED46F18E216475D068F0324E3E74A4A7506B606927329A579D9EEB0F53D8C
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
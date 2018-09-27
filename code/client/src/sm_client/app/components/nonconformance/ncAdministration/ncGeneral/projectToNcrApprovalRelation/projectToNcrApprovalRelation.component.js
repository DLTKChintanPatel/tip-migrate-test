// LINT_TAG DAF29995D5B58472282CA78C467705C9D9914209746E8C52C35E448C26BB80FD
'use strict';
import template from './projectToNcrApprovalRelation.html!text';
import controller from './projectToNcrApprovalRelationState.controller';

let projectToNcrApprovalRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default projectToNcrApprovalRelationComponent;
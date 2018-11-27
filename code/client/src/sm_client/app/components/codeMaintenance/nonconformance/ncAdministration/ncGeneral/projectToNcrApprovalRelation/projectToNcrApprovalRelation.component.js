// LINT_TAG C4843EAF984561C7490E866034142FE7F55C1C9B9BB5D5E44710C16F4210AC0D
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
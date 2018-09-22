'use strict';
import template from './programToNcrApprovalRelation.html!text';
import controller from './programToNcrApprovalRelationState.controller';

let programToNcrApprovalRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programToNcrApprovalRelationComponent;
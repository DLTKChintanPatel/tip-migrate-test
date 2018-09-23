// LINT_TAG 95729960E87E49C01A495F49A031F61145870F87BDD52D5734355DB4B6EE4B46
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
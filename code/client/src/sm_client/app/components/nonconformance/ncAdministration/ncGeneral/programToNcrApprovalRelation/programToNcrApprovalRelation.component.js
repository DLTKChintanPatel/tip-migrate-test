// LINT_TAG AB11E99746ED894559DB133BECCF6A1AEF83B884F3ED75C5474CE9455DC95220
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
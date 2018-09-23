// LINT_TAG A05410622B71D9B9E39EE6ADDF08408DE8FE265DBE6C2C9E33D5E1E058F1302E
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
// LINT_TAG 1F9A618C7AF478CC8AF7AF5E8A95B5D25035DC3B280D0B360142F12CFAF40283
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
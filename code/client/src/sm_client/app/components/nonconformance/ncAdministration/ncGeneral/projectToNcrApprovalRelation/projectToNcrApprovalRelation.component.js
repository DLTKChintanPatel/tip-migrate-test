// LINT_TAG A1C801A3B665FF6C24DEEBCF8E79E8DB0CAED7E3BE3AA5C55553E52B91B989C1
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
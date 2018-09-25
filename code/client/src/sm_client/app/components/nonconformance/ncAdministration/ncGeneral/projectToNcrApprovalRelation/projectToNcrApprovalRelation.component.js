// LINT_TAG 9E58A81EE0FB2129A79125BFCDFA242006C5054AA55B47D7E814623A1E830F2B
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
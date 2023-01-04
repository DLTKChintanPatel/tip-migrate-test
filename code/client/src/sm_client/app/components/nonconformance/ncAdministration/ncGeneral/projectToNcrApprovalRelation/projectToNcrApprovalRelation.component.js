// LINT_TAG FCA4B2548A317ACDD1C339A401C166CD8648C01E311B3371F0328332AAD98373
'use strict';
import template from './projectToNcrApprovalRelation.html-modified.js';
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
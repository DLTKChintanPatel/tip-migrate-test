// LINT_TAG CC7C6B1B0A9F075384E81FBE8E7DB9DDACAD2A7A4996C7A7A5D14F167C972AEC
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
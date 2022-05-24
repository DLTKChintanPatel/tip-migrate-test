// LINT_TAG 312A486DCA70DAC34214821D69E655EF64495C5A5483811529C3748567706C67
'use strict';
import template from './programToNcrApprovalRelation.html-modified.js';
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
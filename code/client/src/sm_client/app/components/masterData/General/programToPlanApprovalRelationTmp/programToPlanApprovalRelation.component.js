// LINT_TAG 8E9815FCF5C2819F0C0F51D63351A17AF17A614B516A898C9A0AC73E1B0E91B8
'use strict';
import template from './programToPlanApprovalRelation.html-modified.js';
import controller from './programToPlanApprovalRelationState.controller';

let programToPlanApprovalRelationComponent = function(){
    return {
        template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
    };
};

export default programToPlanApprovalRelationComponent;
// LINT_TAG 8B3C4597CB51D2F8939BAF1E2C9E8C656F3C0506F9D028CABBFB5B08AE74D99F
'use strict';
import template from './programToPlanApprovalRelationQuery.html-modified.js';
import controller from './programToPlanApprovalRelationQuery.controller';

let programToPlanApprovalRelationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programToPlanApprovalRelationQueryComponent;
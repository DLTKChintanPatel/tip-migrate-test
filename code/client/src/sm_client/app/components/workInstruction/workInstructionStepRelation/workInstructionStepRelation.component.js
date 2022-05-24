// LINT_TAG A70ABA606D3AAF67FBE1E3E08F78B948DC5285B12C874CF6DEE2044DC0993596
'use strict';
import template from './workInstructionStepRelation.html-modified.js';
import controller from './workInstructionStepRelation.controller';

let workInstructionStepRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionStepRelationComponent;
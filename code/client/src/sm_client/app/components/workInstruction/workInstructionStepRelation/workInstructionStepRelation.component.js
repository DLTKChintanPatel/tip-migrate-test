// LINT_TAG B772C1BDA8A6A751D5FF9ECBDC6D9DDD4419A961BC2149894DE47A0CF4EDD46A
'use strict';
import template from './workInstructionStepRelation.html!text';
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
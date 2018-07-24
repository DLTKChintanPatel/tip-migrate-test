'use strict';
import template from './sfeWorkInstructionStepRelation.html!text';
import controller from './sfeWorkInstructionStepRelation.controller';

let sfeWorkInstructionStepRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionStepRelationComponent;
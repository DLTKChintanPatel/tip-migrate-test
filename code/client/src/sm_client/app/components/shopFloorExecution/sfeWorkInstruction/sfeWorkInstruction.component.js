'use strict';
import template from './sfeWorkInstruction.html!text';
import controller from './sfeWorkInstruction.controller';

let sfeWorkInstructionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionComponent;

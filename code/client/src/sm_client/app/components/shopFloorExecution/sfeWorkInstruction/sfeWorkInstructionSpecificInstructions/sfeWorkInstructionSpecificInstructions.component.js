'use strict';
import template from './sfeWorkInstructionSpecificInstructions.html!text';
import controller from './sfeWorkInstructionSpecificInstructions.controller';

let sfeWorkInstructionSpecificInstructionsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionSpecificInstructionsComponent;
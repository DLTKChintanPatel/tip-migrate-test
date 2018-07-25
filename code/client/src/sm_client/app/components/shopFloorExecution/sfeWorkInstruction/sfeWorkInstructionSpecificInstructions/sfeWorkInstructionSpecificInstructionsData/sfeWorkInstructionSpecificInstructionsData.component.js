'use strict';
import template from './sfeWorkInstructionSpecificInstructionsData.html!text';
import controller from './sfeWorkInstructionSpecificInstructionsData.controller';

let sfeWorkInstructionSpecificInstructionsDataComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionSpecificInstructionsDataComponent;
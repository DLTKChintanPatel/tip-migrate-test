'use strict';
import template from './sfeWorkInstructionSpecificInstructionsList.html!text';
import controller from './sfeWorkInstructionSpecificInstructionsList.controller';

let sfeWorkInstructionSpecificInstructionsListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeWorkInstructionSpecificInstructionsListComponent;
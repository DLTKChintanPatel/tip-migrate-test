'use strict';
import template from './sfeInstructions.html!text';
import controller from './sfeInstructions.controller';

let sfeInstructionsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeInstructionsComponent;

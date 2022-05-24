'use strict';
import template from './sfeInstructions.html-modified.js';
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

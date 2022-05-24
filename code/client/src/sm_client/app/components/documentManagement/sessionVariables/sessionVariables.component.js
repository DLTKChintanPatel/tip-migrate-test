// LINT_TAG 669F4C74FA7DA67B16DD8B0BC9A52D719142F90551F6B08D45F8BF9E95F1BA3E
'use strict';
import template from './sessionVariables.html-modified.js';
import controller from './sessionVariables.controller';

let sessionVariablesComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sessionVariablesComponent;
// LINT_TAG 4187A7C52D24A2189ABFD276A9918C3A69F36E0E25E52D13A1FADFCE2D1DDA7B
'use strict';
import template from './gageAndToolModule.html-modified.js';
import controller from './gageAndToolModule.controller';

let gageAndToolModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default gageAndToolModuleComponent;

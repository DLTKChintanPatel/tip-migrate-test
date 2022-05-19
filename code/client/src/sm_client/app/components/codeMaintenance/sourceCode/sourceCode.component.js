// LINT_TAG 753408F4DD90734E16AB15BB3AECA7B1820BF022DC01C7FA8E07E838CF2054B0
'use strict';
import template from './sourceCode.html-modified.js';
import controller from './sourceCodeState.controller';

let sourceCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeComponent;
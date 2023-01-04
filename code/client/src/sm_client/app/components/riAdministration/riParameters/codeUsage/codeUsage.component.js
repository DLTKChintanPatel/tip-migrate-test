// LINT_TAG 10403EB499D2C32B864B5BE3067ED7F6A30E2AABEE7D4D4DFD99F0F43B31A59B
'use strict';
import template from './codeUsage.html-modified.js';
import controller from './codeUsage.controller';

let codeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default codeUsageComponent;

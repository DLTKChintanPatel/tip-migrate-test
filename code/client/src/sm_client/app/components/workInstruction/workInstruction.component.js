// LINT_TAG FEDD14E7BCF293EF5C84CB7EF3EA726489DF47B399969CDCBE0BDA1EB0F75171
'use strict';
import template from './workInstruction.html-modified.js';
import controller from './workInstruction.controller';

let workInstructionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionComponent;

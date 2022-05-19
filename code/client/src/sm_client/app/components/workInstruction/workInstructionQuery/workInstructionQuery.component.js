// LINT_TAG C96E32F6C5B3CB61FFADCA94614EAA97809566356F4D2562D6CB26FAC705275F
'use strict';
import template from './workInstructionQuery.html-modified.js';
import controller from './workInstructionQuery.controller';

let workInstructionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionQueryComponent;
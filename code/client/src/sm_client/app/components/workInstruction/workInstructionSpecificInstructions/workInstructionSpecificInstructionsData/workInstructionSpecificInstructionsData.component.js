// LINT_TAG 34579FAB82CE4441A1B36BD38C2BB8033142337C32C1071FE5DB55E819BAC80
'use strict';
import template from './workInstructionSpecificInstructionsData.html!text';
import controller from './workInstructionSpecificInstructionsData.controller';

let workInstructionSpecificInstructionsDataComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionSpecificInstructionsDataComponent;
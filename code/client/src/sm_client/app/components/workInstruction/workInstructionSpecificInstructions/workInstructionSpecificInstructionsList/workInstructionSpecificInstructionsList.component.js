// LINT_TAG 606A58969C243577A677B4A8E0480B9C6C46D4A27B8916AF630089E7D188C5EE
'use strict';
import template from './workInstructionSpecificInstructionsList.html!text';
import controller from './workInstructionSpecificInstructionsList.controller';

let workInstructionSpecificInstructionsListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionSpecificInstructionsListComponent;
// LINT_TAG 7CDE933179FE00A74D83666E05967376324996FAE2F6CD15B29D16DDA25D954F
'use strict';
import template from './workInstructionSpecificInstructionsList.html-modified.js';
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
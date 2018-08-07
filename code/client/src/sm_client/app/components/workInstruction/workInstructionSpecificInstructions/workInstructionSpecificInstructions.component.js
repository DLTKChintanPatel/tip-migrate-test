// LINT_TAG 9BD0C3FD4742E20D9D728959160F989451D651A067B650CEDA13CD36F386607E
'use strict';
import template from './workInstructionSpecificInstructions.html!text';
import controller from './workInstructionSpecificInstructions.controller';

let workInstructionSpecificInstructionsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionSpecificInstructionsComponent;
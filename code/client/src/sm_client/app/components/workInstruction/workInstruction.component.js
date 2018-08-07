// LINT_TAG 39CDD955F9BB6FB6B2491B6D1C7E7D8F698FA25EB7903EB697EF49A7FD8AA168
'use strict';
import template from './workInstruction.html!text';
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

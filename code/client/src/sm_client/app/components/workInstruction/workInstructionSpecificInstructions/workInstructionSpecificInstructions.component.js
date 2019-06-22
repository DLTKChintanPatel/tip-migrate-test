// LINT_TAG 6ABACF58C03B887D96F69DDDE5240E3CA20B4A313C544D3D283D39D90461312E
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
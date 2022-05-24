// LINT_TAG BEE168FEACFD2CFA9FFBF2796C47A487DB7C3290FC9A7B62B5AF19793DA38F68
'use strict';
import template from './machineCode.html-modified.js';
import controller from './machineCodeState.controller';

let machineCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default machineCodeComponent;
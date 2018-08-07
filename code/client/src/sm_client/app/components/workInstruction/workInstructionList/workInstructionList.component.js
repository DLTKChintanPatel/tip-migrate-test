// LINT_TAG 3A042399801EB3C17FECFBAB0260697CBDCFA2845496DAA8A2A3990E7BB2061D
'use strict';
import template from './workInstructionList.html!text';
import controller from './workInstructionList.controller';

let workInstructionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionListComponent;
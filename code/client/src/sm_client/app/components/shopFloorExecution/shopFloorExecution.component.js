// LINT_TAG 62959457734367645753629371589230662621561876438833107141545405959486919066977
//'use strict';
import template from './shopFloorExecution.html!text';
import controller from './shopFloorExecutionState.controller';

let shopFloorExecutionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default shopFloorExecutionComponent;
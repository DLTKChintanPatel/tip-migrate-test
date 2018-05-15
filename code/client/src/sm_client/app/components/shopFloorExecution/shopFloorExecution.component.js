// LINT_TAG 89058776719146469618565692658388992188139310052856376747903135207461475612746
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
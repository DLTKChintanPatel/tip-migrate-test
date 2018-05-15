// LINT_TAG 104392195563207923192765510108284716043249884523416436362484075605607519052400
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
// LINT_TAG 96050816711697949468374491331048186797133006235846850740802950431441161027132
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
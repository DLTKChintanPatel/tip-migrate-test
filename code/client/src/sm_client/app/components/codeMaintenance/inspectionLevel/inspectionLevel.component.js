// LINT_TAG 735E508DC19F392CD55014988B397605A016456DE563D47DDF6127AFC7FE2491
'use strict';
import template from './inspectionLevel.html!text';
import controller from './inspectionLevelState.controller';

let inspectionLevelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelComponent;
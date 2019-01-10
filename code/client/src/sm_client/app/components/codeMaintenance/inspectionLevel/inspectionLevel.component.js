// LINT_TAG A241ECF969BF7B452B5722299990B78F298C9F0735E5FCDDCFA9DE6B59EDC444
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
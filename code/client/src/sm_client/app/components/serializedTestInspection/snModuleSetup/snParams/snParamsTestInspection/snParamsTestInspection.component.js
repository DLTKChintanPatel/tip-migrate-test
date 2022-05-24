// LINT_TAG 285D6255A82BF33FA1F3665516F40C723E675D6D3255B4FCB3A5B01F1C34E11D
'use strict';
import template from './snParamsTestInspection.html-modified.js';
import controller from './snParamsTestInspection.controller';

let snParamsTestInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsTestInspectionComponent;

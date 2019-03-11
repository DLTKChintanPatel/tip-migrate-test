// LINT_TAG E04E8FCB5541D37766426C3C6CCA443D513BB5A7B670F7474D771DF00BDBE8B5
'use strict';
import template from './snParamsTestInspection.html!text';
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

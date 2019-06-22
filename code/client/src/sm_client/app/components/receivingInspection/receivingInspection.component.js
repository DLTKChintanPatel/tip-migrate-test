// LINT_TAG E20C7F620E8415988F3703AAB3E0677E9BEE71E36537344C386138BE1761B062
'use strict';
import template from './receivingInspection.html!text';
import controller from './receivingInspectionState.controller';

let receivingInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default receivingInspectionComponent;
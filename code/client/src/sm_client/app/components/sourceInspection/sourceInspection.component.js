'use strict';
import template from './sourceInspection.html!text';
import controller from './sourceInspectionState.controller';

let sourceInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceInspectionComponent;

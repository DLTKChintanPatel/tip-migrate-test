// LINT_TAG 15C9CDEB349A535D2E980368A48565E13DC33ECDA76B6AD4E6140575143B1FB6
'use strict';
import template from './chProcessReportType.html!text';
import controller from './chProcessReportTypeState.controller';

let chProcessReportTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeComponent;
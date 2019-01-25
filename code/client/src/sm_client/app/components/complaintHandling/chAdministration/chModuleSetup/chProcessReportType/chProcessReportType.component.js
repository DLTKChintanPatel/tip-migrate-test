// LINT_TAG D0FD0273C58D8F3B0E514008E86E219164EB735E0C64EE821F2BAC48E864C2D8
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
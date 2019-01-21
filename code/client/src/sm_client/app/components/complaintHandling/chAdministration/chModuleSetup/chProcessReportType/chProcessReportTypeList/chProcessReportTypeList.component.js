// LINT_TAG 140D3AB3EF7591B3C01809381ADF5FC26A22AEF469D4141ADD792D214E54B221
'use strict';
import template from './chProcessReportTypeList.html!text';
import controller from './chProcessReportTypeList.controller';

let chProcessReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeListComponent;
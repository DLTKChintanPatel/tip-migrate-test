// LINT_TAG 8A9030D18F6119BAD893E739A6D110F268760DFB56E372FB16299EF1D577DF72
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
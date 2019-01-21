// LINT_TAG 6C557CED2AF02820281B119AE193E2E03A776C9E2DE093867E1F47E0D7D5A3B7
'use strict';
import template from './chProcessReportTypeGeneral.html!text';
import controller from './chProcessReportTypeGeneral.controller';

let chProcessReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeGeneralComponent;
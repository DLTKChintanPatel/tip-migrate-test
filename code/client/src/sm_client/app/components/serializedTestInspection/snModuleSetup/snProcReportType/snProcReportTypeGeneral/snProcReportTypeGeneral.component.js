// LINT_TAG B1AD09E6AAD45286AD5A9A6550CE8F155A8E2246C4B1842DD5BB3E9EFCF01D45
'use strict';
import template from './snProcReportTypeGeneral.html!text';
import controller from './snProcReportTypeGeneral.controller';

let snProcReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snProcReportTypeGeneralComponent;

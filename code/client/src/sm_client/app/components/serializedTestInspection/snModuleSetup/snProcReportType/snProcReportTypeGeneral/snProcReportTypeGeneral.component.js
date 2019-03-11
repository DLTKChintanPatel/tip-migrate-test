// LINT_TAG 65C290CAD8E1A5504E6A45F6E75EF8C9435382E12AFD0ECAC485CE5712BCBC09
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

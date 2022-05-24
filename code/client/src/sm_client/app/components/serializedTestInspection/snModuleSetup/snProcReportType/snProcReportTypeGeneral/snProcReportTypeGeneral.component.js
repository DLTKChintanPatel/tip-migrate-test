// LINT_TAG 6EB959B7821E7DEFD62AB1C83E9524671F4EEB8681B18B3D2226DBD568590E95
'use strict';
import template from './snProcReportTypeGeneral.html-modified.js';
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

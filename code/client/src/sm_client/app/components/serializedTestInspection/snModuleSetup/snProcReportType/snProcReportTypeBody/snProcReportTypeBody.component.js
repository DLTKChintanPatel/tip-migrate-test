// LINT_TAG 800129A22C16352B687614E73CEBE04A0A8BC9B77AD26E2528D4BAC10611ADF4
'use strict';
import template from './snProcReportTypeBody.html-modified.js';
import controller from './snProcReportTypeBody.controller';

let snProcReportTypeBodyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snProcReportTypeBodyComponent;

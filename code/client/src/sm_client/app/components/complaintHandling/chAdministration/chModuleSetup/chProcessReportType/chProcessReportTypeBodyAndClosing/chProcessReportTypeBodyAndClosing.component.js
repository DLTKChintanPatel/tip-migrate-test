// LINT_TAG 55033BF17A61B2895AFB9F11C79A7CC4913A4C9917EE7BDCF17F05F91B83725C
'use strict';
import template from './chProcessReportTypeBodyAndClosing.html!text';
import controller from './chProcessReportTypeBodyAndClosing.controller';

let chProcessReportTypeBodyAndClosingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeBodyAndClosingComponent;
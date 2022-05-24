// LINT_TAG 7C2AC82520342541B17CFBEA0038C7850FD16524F5EFC7A4DF2FB94E2632199A
'use strict';
import template from './chProcessReportTypeBodyAndClosing.html-modified.js';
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
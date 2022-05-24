// LINT_TAG 499FC4D4E40D18apq34FFF32D72454A5970B6DD61B3FD40C77928076F0179A1D
'use strict';
import template from './apqProcessReportTypeBodyAndClosing.html-modified.js';
import controller from './apqProcessReportTypeBodyAndClosing.controller';

let apqProcessReportTypeBodyAndClosingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default apqProcessReportTypeBodyAndClosingComponent;
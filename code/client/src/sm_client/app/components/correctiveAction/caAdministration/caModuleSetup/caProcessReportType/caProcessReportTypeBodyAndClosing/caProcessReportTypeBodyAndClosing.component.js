// LINT_TAG 499FC4D4E40D18CA34FFF32D72454A5970B6DD61B3FD40C77928076F0179A1D
'use strict';
import template from './caProcessReportTypeBodyAndClosing.html-modified.js';
import controller from './caProcessReportTypeBodyAndClosing.controller';

let caProcessReportTypeBodyAndClosingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caProcessReportTypeBodyAndClosingComponent;
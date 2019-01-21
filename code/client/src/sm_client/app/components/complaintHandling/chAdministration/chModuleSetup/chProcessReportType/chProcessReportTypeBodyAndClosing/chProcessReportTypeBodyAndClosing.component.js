// LINT_TAG 5B9654159209641550767A9013C2B0AB5EDC82A4F302619119EB283008BDD2D3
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
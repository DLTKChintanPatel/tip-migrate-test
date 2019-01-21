// LINT_TAG 94AA33EA1CFCEA9915DFACEB67377A2F73930B7D797B43B5D43A177D4A1C0C68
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
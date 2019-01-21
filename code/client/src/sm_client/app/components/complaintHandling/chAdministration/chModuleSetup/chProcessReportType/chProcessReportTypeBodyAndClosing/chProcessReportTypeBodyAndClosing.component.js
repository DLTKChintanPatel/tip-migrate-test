// LINT_TAG 2260EF4DDAB621E9CFAEF542D2A816F943EE7073FD9CE7DB1DF474F98F94D9EF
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
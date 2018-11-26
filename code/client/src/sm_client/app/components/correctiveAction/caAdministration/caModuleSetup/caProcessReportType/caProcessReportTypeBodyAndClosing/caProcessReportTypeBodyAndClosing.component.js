// LINT_TAG 4A1389146D7AC232FD28F6C814BCD982F75228176C25CCC1A0848DEC4A3FE908
'use strict';
import template from './caProcessReportTypeBodyAndClosing.html!text';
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
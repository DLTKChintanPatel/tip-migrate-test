// LINT_TAG 8A1E4A0D7BA069F4CA3E8AED0BA449C2127B697B47F3C502F9AD5F2CAB97FE5B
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
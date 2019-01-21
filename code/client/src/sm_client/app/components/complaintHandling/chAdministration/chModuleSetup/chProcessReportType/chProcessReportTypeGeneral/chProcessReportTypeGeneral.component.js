// LINT_TAG 474F203AF9E2B77D9F31F9CA92370A90D1126FBC3CB8D0F4CB6077758B019B4C
'use strict';
import template from './chProcessReportTypeGeneral.html!text';
import controller from './chProcessReportTypeGeneral.controller';

let chProcessReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeGeneralComponent;
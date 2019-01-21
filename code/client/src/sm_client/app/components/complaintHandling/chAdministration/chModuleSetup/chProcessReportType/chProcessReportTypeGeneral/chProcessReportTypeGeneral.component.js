// LINT_TAG A8B023DC839EC5ECBFE2EAE68E0402FFBCE1E909EAA770612CB25BF0C5F4AC99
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
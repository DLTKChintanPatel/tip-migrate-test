// LINT_TAG 3F4D249883082086768B3ECE60C3CCAD134C877B9B19F954058A886AB1D36A26
'use strict';
import template from './chProcessReportTypeIntroduction.html!text';
import controller from './chProcessReportTypeIntroduction.controller';

let chProcessReportTypeIntroductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeIntroductionComponent;
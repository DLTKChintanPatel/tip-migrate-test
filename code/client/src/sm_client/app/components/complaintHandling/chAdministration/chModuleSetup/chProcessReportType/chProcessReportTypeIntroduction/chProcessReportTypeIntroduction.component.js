// LINT_TAG 241D90B931D214E5A761F33A50EFF7D170ECA629445D0A415195EE1BA2E5A4FF
'use strict';
import template from './chProcessReportTypeIntroduction.html-modified.js';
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
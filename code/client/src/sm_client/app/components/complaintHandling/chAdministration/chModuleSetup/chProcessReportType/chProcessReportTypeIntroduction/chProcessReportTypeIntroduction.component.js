// LINT_TAG 5CF943FC866D0457394CBAE5F1804F9A71D4D05DA91D98E174778821E8783A8D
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
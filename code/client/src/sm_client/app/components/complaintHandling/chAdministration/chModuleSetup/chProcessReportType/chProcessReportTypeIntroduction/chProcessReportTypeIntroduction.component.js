// LINT_TAG 71D6E20E2F4F99B10E156AE564E624FFF1CC03A148FC25049E973C3DF2E34103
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
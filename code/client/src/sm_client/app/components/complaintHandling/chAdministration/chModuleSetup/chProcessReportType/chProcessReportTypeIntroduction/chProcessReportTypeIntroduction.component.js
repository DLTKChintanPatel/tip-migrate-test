// LINT_TAG 4F04721B62AE5CDA3789DEB8DDCA2B7F8741ECFB09A62E69E6D9BB1CA31FF08C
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
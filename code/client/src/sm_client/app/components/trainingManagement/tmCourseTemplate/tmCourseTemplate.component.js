// LINT_TAG C2BC0A19436E2BF73CF2B1C88A576C79284B55A41A55634ABFC134EADF2C0D6A
'use strict';
import template from './tmCourseTemplate.html!text';
import controller from './tmCourseTemplateState.controller';

let tmCourseTemplateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmCourseTemplateComponent;

// LINT_TAG 62A7279BFD6A44254785F57B23AD2A2BB8DD5F08FA59A85A9B5460B24F4259E3
'use strict';
import template from './tmCourseTemplate.html-modified.js';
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

// LINT_TAG 1B4B90C82BD20B0481A9005EC7B825B01A626660985E74C946AF8E4970309542
'use strict';
import template from './tmCourseTemplateCourse.html-modified.js';
import controller from './tmCourseTemplateCourse.controller';

let tmCourseTemplateCourseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmCourseTemplateCourseComponent;

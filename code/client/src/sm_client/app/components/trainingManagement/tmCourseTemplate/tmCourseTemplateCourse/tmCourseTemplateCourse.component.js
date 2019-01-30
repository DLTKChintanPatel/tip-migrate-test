// LINT_TAG 55FCBD1C1B6990204116EE2FE566B7CF903E91E3765F3533A9743E6814827148
'use strict';
import template from './tmCourseTemplateCourse.html!text';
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

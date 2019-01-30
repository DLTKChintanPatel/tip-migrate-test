// LINT_TAG 3302E07EF3D607142D8A0342D6431C0F7B1EBF3CBE8B1C14560394C7034A5BE9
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

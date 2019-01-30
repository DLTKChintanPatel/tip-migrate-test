// LINT_TAG 2703C3E7DCD8FAE39E6FFD687682B8F230CCA4789D016A80535CA15B728D59F6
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

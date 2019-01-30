// LINT_TAG 3AEA2907A579AB53E81096D138A2F824CE376D479306935440940DE7E77C1D81
'use strict';
import template from './tmCourseTemplateList.html!text';
import controller from './tmCourseTemplateList.controller';

let tmCourseTemplateListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmCourseTemplateListComponent;

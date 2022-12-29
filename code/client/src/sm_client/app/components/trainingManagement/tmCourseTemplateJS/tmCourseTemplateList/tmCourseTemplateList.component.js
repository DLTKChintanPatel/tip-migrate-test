// LINT_TAG 19EB14893FB81AB3918EEB13BDA32A0C701FBF799B0AB1DA9D6EBE62D153F7F2
'use strict';
import template from './tmCourseTemplateList.html-modified.js';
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

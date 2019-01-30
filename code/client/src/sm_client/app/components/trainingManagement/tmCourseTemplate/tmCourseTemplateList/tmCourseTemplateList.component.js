// LINT_TAG 97F390D678E80602E7D06C3281999EBD25C0E59D3DB0FBE3B973D2AA05F17D27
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

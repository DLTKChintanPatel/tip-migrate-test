// LINT_TAG 56F1B7B76E0ACA78C99640EF27A521C6D49F604A3E1E8F9C3737779CD05D6547
'use strict';
import template from './dataSegmentQuery.html-modified.js';
import controller from './dataSegmentQuery.controller';

let dataSegmentQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dataSegmentQueryComponent;

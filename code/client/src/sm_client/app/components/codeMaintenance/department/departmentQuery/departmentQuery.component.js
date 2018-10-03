// LINT_TAG 6B6383AFF8D8FCCC6D55941C1949F9BFE2376028A728DE60930E6B2688DC2555
'use strict';
import template from './departmentQuery.html!text';
import controller from './departmentQuery.controller';

let departmentQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default departmentQueryComponent;

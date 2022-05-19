// LINT_TAG BE4D2D4294B8632A9E2C57861FE28AB6861A4613B58A292C197ECADFE366E898
'use strict';
import template from './department.html-modified.js';
import controller from './departmentState.controller';

let departmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default departmentComponent;
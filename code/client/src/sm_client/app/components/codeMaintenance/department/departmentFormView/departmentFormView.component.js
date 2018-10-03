// LINT_TAG 146C07920A6BF9E748F40C4249CE71F12D78618C031E3533118E9FD23E8CC71B
'use strict';
import template from './departmentFormView.html!text';
import controller from './departmentFormView.controller';

let departmentFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default departmentFormViewComponent;

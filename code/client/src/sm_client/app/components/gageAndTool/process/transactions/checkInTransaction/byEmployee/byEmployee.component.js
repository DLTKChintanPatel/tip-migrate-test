// LINT_TAG 2B428F9784BA43B6D244F451FD20B22287204742E5B12B1FCDC3684F9260333D
'use strict';
import template from './byEmployee.html!text';
import controller from './byEmployee.controller';

let byEmployeeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default byEmployeeComponent;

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

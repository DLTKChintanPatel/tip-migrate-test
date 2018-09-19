'use strict';
import template from './loginIdSupplierAccess.html!text';
import controller from './loginIdSupplierAccess.controller';

let loginIdSupplierAccessComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdSupplierAccessComponent;

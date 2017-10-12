'use strict';
import template from './bySupplier.html!text';
import controller from './bySupplier.controller';

let bySupplierComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default bySupplierComponent;
'use strict';
import template from './bySupplier.html-modified.js';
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
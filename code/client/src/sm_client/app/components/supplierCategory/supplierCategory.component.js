'use strict';
import template from './supplierCategory.html-modified.js';
import controller from './supplierCategory.controller';

let supplierCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierCategoryComponent;

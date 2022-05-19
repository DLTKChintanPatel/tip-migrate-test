// LINT_TAG B3816FC9A793DD2C79A8CA3C5A72929E84A76F58F8518B38EC635485DC603A15
'use strict';
import template from './dmAssociatedSuppliers.html-modified.js';
import controller from './dmAssociatedSuppliers.controller';

let dmAssociatedSuppliersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmAssociatedSuppliersComponent;
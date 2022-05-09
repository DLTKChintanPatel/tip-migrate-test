'use strict';
import template from './supplierQuery.html';
import controller from './supplierQuery.controller';

let supplierQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierQueryComponent;

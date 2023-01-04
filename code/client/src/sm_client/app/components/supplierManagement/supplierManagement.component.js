'use strict';
import template from './supplierManagement.html-modified.js';
import controller from './supplierManagementState.controller';

let supplierManagementComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierManagementComponent;
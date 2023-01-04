'use strict';
import template from './supplierRecovery.html-modified.js';
import controller from './supplierRecovery.controller';

let supplierRecoveryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default supplierRecoveryComponent;
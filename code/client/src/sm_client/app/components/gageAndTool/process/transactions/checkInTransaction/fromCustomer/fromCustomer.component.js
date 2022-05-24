// LINT_TAG 10A52C50B47FBBF630B8698CD9B31F52CEFF40C778FD49C07AC044EA7DC9B058
'use strict';
import template from './fromCustomer.html-modified.js';
import controller from './fromCustomer.controller';

let fromCustomerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default fromCustomerComponent;

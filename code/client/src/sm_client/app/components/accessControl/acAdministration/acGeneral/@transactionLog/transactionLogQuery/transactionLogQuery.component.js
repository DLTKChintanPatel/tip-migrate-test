// LINT_TAG 698CBF2C485B6BD4BAC610EF6EF1D9E0323113F37071D433CA5FB2D379959B20
'use strict';
import template from './transactionLogQuery.html!text';
import controller from './transactionLogQuery.controller';

let TransactionLogQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default TransactionLogQueryComponent;

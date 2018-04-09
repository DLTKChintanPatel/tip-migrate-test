'use strict';
import template from './sfeTransactions.html!text';
import controller from './sfeTransactions.controller';

let sfeTransactionsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeTransactionsComponent;

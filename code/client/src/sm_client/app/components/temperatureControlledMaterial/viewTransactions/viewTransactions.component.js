// LINT_TAG 1DDE78ADA91F113A8AE4F7B69A6493507A9301654D7848BE50BC570B73DA8882
'use strict';
import template from './viewTransactions.html!text';
import controller from './viewTransactionsState.controller';

let viewTransactionsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default viewTransactionsComponent;

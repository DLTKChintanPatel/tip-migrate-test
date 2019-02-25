// LINT_TAG A86F730A391730C202BFEB35AC14378697A5A4E6ED690293E137E23EB4A12136
'use strict';
import template from './checkInTransaction.html!text';
import controller from './checkInTransactionState.controller';

let checkInTransactionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default checkInTransactionComponent;
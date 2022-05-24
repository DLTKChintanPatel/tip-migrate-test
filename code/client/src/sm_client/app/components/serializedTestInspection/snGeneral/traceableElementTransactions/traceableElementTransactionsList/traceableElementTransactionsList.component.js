// LINT_TAG CFC4EF43DCFC8EA3145BA1368AE44E381786F77F582130D06A3838DFBF8B191C
'use strict';

import template from './traceableElementTransactionsList.html-modified.js';
import controller from './traceableElementTransactionsList.controller';

let traceableElementTransactionsListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default traceableElementTransactionsListComponent;

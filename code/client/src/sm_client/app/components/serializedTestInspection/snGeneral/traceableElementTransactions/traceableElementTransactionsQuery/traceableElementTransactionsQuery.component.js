// LINT_TAG 81D7CA8BEEC805E7F88EAB748B0F92CCE3827BB0CB2B03195554D1308F108DC
'use strict';

import template from './traceableElementTransactionsQuery.html-modified.js';
import controller from './traceableElementTransactionsQuery.controller';

let traceableElementTransactionsQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default traceableElementTransactionsQueryComponent;

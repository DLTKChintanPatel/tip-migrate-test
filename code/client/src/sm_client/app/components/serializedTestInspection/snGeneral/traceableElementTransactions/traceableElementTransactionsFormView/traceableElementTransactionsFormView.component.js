// LINT_TAG 81D7CA8BEEC805E7F88EAB748B0F92CCE3827BB0CB2B03195554D1308F108DC
'use strict';

import template from './traceableElementTransactionsFormView.html-modified.js';
import controller from './traceableElementTransactionsFormView.controller';

let traceableElementTransactionsFormViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default traceableElementTransactionsFormViewComponent;

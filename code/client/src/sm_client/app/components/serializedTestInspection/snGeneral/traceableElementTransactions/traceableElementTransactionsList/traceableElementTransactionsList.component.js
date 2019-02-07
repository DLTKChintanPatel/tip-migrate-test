// LINT_TAG 965163547DFC02572131BF7C32EE2044E6108FF4908A69C5942DCA3A1E5A65B4
'use strict';

import template from './traceableElementTransactionsList.html!text';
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

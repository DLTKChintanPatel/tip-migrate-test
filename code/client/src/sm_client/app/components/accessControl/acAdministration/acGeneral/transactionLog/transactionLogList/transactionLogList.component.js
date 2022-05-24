// LINT_TAG DFA93539AFD1CAEC690EE77AD8609252A057ABA34E064560B5A0D0AF7B047DED
'use strict';

import template from './transactionLogList.html-modified.js';
import controller from './transactionLogList.controller';

let transactionLogListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default transactionLogListComponent;
// LINT_TAG E1B9F364EE4AA435656AA906779B268EFE2B56C83A0ACB0B7DA0176EB0F0FEE5
'use strict';
import template from './tcmTransactionOut.html-modified.js';
import controller from './tcmTransactionOut.controller';

let tcmTransactionOutComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcmTransactionOutComponent;

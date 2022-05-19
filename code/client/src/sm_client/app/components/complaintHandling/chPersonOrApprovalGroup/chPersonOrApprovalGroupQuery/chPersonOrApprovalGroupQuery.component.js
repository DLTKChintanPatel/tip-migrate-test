// LINT_TAG E1294BC497B062EBCB29C58A051723E5377CCA4FB0033F14B7E3B1DAA7138013
'use strict';
import template from './chPersonOrApprovalGroupQuery.html-modified.js';
import controller from './chPersonOrApprovalGroupQuery.controller';

let chPersonOrApprovalGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chPersonOrApprovalGroupQueryComponent;

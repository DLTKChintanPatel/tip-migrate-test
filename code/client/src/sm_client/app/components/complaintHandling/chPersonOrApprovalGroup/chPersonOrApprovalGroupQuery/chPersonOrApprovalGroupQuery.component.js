// LINT_TAG A3FEDFD25E71003914B23E5BD52AB2A779D8FD1261099011D8CD97C15D5D236F
'use strict';
import template from './chPersonOrApprovalGroupQuery.html!text';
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

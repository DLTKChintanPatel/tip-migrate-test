// LINT_TAG 9B9846ACFE44B4D5C52BD7CAA763AF27A76BCE7E0A38CA58991358517A32281E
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

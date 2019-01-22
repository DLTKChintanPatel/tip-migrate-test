// LINT_TAG AAA8549026093CBF65C1BB73CABBC37C089DEB9BFD8615DF0DC63F968E65D895
'use strict';
import template from './chApprovals.html!text';
import controller from './chApprovals.controller';

let chApprovalsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chApprovalsComponent;
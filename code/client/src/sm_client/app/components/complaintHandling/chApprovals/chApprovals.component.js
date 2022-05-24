// LINT_TAG C84A476FE79FD42B592423256FD1C464AEE47BA3631897BB073643CBDE529D23
'use strict';
import template from './chApprovals.html-modified.js';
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
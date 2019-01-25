// LINT_TAG DE9460FA3893D199ECD5B43AAF2387CF9D4A54A6EA8807350C033BFB78773CF9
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
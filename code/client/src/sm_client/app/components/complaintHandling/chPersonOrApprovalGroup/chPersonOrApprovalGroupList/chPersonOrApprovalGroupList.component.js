// LINT_TAG 2E49BBC390374C2D698EAD95DA269ABE46B9FD6D7074989D1C2FC556E133A79E
'use strict';
import template from './chPersonOrApprovalGroupList.html!text';
import controller from './chPersonOrApprovalGroupList.controller';

let chPersonOrApprovalGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chPersonOrApprovalGroupListComponent;

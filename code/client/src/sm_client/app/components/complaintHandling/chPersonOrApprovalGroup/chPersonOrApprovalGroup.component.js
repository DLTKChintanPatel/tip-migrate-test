// LINT_TAG CCA40EC646A701058A0A5F575EB31A6B1DF60C400FF529BA73D26F0BF65FD88D
'use strict';
import template from './chPersonOrApprovalGroup.html!text';
import controller from './chPersonOrApprovalGroupState.controller';

let chPersonOrApprovalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chPersonOrApprovalGroupComponent;

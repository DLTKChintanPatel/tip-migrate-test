// LINT_TAG 59CE8890DF1081A2A72A2BFBEC3D9148B52E1E30DB6DBE832C8A92D2896FD0CE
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

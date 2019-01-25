// LINT_TAG 854EB0F98DD615B40C835E49C570F05466693FF4E81B5BF515D210ECE95C0D23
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

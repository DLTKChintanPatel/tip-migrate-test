// LINT_TAG 15308C236770BC172254B12872CB31EDAFCB739A464DAB1A9CC5C3095C96A186
'use strict';
import template from './chPersonOrApprovalGroupList.html-modified.js';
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

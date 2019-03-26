// LINT_TAG C2F803D83D9BD4340555F6598FE3F7332F43FE2EB35757E03CCDD34FDFE4FB2D
'use strict';
import template from './serialNumAssignmentsFormView.html!text';
import controller from './serialNumAssignmentsFormView.controller';

let serialNumAssignmentsFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default serialNumAssignmentsFormViewComponent;

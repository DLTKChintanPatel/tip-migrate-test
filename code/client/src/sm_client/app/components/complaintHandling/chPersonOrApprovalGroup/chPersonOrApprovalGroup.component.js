// LINT_TAG 40083ED1EEF2FE4A50A4D7665D25C2EC58F176DDA5B77AAA0BCE2185E2BD4544
'use strict';
import template from './chPersonOrApprovalGroup.html-modified.js';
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

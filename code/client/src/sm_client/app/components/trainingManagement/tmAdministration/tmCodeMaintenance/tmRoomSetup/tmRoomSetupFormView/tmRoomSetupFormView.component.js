// LINT_TAG 641F09B1AD0A7E6144922A85C6CCA4C49422759FD75743AB2518E0B16EC6CD3C
'use strict';
import template from './tmRoomSetupFormView.html!text';
import controller from './tmRoomSetupFormView.controller';

let tmRoomSetupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmRoomSetupFormViewComponent;

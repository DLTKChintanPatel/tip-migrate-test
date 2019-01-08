// LINT_TAG A130FBC8ACC8CC0B3E46C2CC989ACC3678ECA83828D58907548FB577163FCB97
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

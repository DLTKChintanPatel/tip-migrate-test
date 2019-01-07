// LINT_TAG 8EDB7ED92A07A412B7C8C364A680F3FC69D7FD39C8A34CDEC0ABCB2E402E3AF8
'use strict';
import template from './complaintHandling.html!text';
import controller from './complaintHandlingState.controller';

let complaintHandlingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default complaintHandlingComponent;
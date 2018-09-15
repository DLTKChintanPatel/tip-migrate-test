// LINT_TAG 9B44168C36DB32DC7A563E2A262904B9A5EB017B75BD34A889691486DF910E7B
'use strict';
import template from './dispositionCodeList.html!text';
import controller from './dispositionCodeList.controller';

let dispositionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeListComponent;

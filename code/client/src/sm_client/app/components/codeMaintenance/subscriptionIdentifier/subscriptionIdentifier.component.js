// LINT_TAG FC72943C8D13E1625A21BE2EFD5049C082590957E5168B27AB8DFB7B06F0D46E
'use strict';
import template from './subscriptionIdentifier.html!text';
import controller from './subscriptionIdentifierState.controller';

let subscriptionIdentifierComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default subscriptionIdentifierComponent;
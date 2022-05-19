// LINT_TAG 4887135CED7BC0D754145C3EDDE86A89700F7C14244916639D1E4EEE4FBA189
'use strict';
import template from './subscriptionIdentifierList.html-modified.js';
import controller from './subscriptionIdentifierList.controller';

let subscriptionIdentifierListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default subscriptionIdentifierListComponent;

// LINT_TAG 94C0DA1CF97D3410D107393343112FA8C362259C22A97FB306E93B6D56B480F8
'use strict';
import template from './processCodeFormView.html!text';
import controller from './processCodeFormView.controller';

let processCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeFormViewComponent;

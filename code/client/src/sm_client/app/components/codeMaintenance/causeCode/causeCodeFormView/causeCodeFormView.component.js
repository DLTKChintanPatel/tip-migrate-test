// LINT_TAG 4ABEF8DAE2A5D6759DFEEAB9C2EFA755968B063F529A51F314F8E1713D60577B
'use strict';
import template from './causeCodeFormView.html!text';
import controller from './causeCodeFormView.controller';

let causeCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeFormViewComponent;

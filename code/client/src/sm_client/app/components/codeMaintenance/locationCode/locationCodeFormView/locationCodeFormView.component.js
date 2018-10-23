// LINT_TAG 8D202C9C5C19D28488373CE1669420530E405CFA21789218FB0212E6820ACAB0
'use strict';
import template from './locationCodeFormView.html!text';
import controller from './locationCodeFormView.controller';

let locationCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeFormViewComponent;

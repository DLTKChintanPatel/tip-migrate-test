// LINT_TAG B331362972BB108DD289148854F1D3690F972FA31A64C2AFB769579B01D6BFEC
'use strict';
import template from './dmHeaderPageFormView.html!text';
import controller from './dmHeaderPageFormView.controller';

let dmHeaderPageFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageFormViewComponent;

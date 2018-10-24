// LINT_TAG 6BC6ADF2A32FB54DDB8BFDC5634F937F708E181C70B7B9F4431D2C483F8368A4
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

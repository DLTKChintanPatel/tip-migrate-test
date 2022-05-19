// LINT_TAG 40F6E56EE31B1A51FB5A4CA7EA5B3D5017DC0916885A1D7E9A4C337552B8AA2C
'use strict';
import template from './procedureCodeFormView.html-modified.js';
import controller from './procedureCodeFormView.controller';

let procedureCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeFormViewComponent;

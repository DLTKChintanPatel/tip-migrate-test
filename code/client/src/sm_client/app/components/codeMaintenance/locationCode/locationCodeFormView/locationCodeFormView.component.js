// LINT_TAG EC085C2045EC2C3BDD1E6DA764BCD8196A6C21201719D13E4641A699A91D5013
'use strict';
import template from './locationCodeFormView.html-modified.js';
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

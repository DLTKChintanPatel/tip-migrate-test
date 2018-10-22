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

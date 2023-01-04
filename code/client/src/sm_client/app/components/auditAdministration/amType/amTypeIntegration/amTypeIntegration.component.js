// LINT_TAG D7EB6EDC49D9C19AE096A1515D3F5D6DD0777383A76CAEE32C6893918D2F343F
'use strict';
import template from './amTypeIntegration.html-modified.js';
import controller from './amTypeIntegration.controller';

let amTypeIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeIntegrationComponent;

// LINT_TAG EDEAF56324191F7FF5E70E829EF1C76A497FA83FCB1A818412DF17081CF8A67B
'use strict';
import template from './amTypeActivation.html-modified.js';
import controller from './amTypeActivation.controller';

let amTypeActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeActivationComponent;

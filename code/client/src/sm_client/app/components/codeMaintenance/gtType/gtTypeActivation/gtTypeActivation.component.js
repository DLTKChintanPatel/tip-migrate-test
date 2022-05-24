// LINT_TAG CCFBA8AAE0046178E85EEBD4617A701950AFA1936007A5E25B7CB2F882D10D5C
'use strict';
import template from './gtTypeActivation.html-modified.js';
import controller from './gtTypeActivation.controller';

let gtTypeActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtTypeActivationComponent;

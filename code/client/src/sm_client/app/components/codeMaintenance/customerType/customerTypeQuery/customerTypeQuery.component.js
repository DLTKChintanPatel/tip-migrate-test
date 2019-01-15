// LINT_TAG CD2D23D5C2694EB20A86C8B976059D254242AC4372CAD3457E3658DB38F63F0E
'use strict';
import template from './customerTypeQuery.html!text';
import controller from './customerTypeQuery.controller';

let customerTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeQueryComponent;

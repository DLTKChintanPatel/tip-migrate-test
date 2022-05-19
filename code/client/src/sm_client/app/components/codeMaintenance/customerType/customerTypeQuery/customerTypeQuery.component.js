// LINT_TAG 213DB0308D0683A18448AB8CD2168C1087CBB392DC45F8E339AB3AF2160372CC
'use strict';
import template from './customerTypeQuery.html-modified.js';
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

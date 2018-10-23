// LINT_TAG 14484F445A4523EFDA091018F2C64346ADCCBEA5FECE364F9D3AFA2D83327745
'use strict';
import template from './locationCodeQuery.html!text';
import controller from './locationCodeQuery.controller';

let locationCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeQueryComponent;

// LINT_TAG FD5E7424A9C123BA8214AEFB0B23DC8EF617F2E6708D483FF97C62CF457207F6
'use strict';
import template from './locationCode.html!text';
import controller from './locationCode.controller';

let locationCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeComponent;

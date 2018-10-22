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

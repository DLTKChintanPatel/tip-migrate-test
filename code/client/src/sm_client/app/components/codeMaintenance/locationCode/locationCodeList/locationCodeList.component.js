'use strict';
import template from './locationCodeList.html!text';
import controller from './locationCodeList.controller';

let locationCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeListComponent;

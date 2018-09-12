'use strict';
import template from './currentBusinessUnit.html!text';
import controller from './currentBusinessUnit.controller';

let currentBusinessUnitComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default currentBusinessUnitComponent;

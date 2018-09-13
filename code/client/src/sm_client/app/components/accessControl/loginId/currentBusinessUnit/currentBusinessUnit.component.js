// LINT_TAG 285A443AD4D6928AE1D36137C96E1224BC7CC68CD0F919DD7CC1D9F25AEEE6BA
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

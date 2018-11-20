// LINT_TAG 2E1D024EF13DFABAC81410E362CF9332333BDA2E74C8A3741CE8896A5B22A182
'use strict';
import template from './amTypePopUp.html!text';
import controller from './amTypePopUp.controller';

let amTypePopUpComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypePopUpComponent;

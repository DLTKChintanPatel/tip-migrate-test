// LINT_TAG 245F07729E783771BA4DFAF7D5FB791A3E1C1157F2117E4AB3A15F854454F0DB
'use strict';
import template from './ipGlobalParamsActivation.html-modified.js';
import controller from './ipGlobalParamsActivation.controller';

let ipGlobalParamsActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipGlobalParamsActivationComponent;

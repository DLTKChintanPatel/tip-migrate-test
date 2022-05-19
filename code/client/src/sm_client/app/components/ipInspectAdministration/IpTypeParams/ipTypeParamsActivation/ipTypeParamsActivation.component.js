// LINT_TAG 245F07729E783771BA4DFAF7D5FB791A3E1C1157F2117E4AB3A15F854454F0DB
'use strict';
import template from './ipTypeParamsActivation.html-modified.js';
import controller from './ipTypeParamsActivation.controller';

let ipTypeParamsActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipTypeParamsActivationComponent;

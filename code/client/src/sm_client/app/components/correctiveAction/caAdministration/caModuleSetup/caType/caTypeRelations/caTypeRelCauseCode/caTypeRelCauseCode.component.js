// LINT_TAG 3833764A21FFB947AE24819309568198F2953C9B6D072A01EA8EC30A3253AF1E
'use strict';
import template from './caTypeRelCauseCode.html!text';
import controller from './caTypeRelCauseCode.controller';

let caTypeRelCauseCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCauseCodeComponent;
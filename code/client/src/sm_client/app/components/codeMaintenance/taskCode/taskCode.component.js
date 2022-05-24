// LINT_TAG B20888230C08C95991FE854359767A11B0FFB08FF06DF823A88E2A3B16D5B01B
'use strict';
import template from './taskCode.html-modified.js';
import controller from './taskCode.controller';

let taskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeComponent;
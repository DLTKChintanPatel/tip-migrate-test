// LINT_TAG 360D2306F49B768EEDD6F084AE7AF51229A8984631E87B5F9F11480B90A72278
'use strict';
import template from './amTypeEscalation.html-modified.js';
import controller from './amTypeEscalation.controller';

let amTypeEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeEscalationComponent;

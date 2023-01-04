// LINT_TAG DCDE7367ED86BA365DDCB7091B5406B3106C181B2825A0A7B6D024CD94A61B68
'use strict';
import template from './default.html-modified.js';
import controller from './default.controller';

let defaultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defaultComponent;

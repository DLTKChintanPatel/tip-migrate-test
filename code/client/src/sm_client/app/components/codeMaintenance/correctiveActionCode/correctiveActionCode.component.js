// LINT_TAG 2DC310F505389AFA2F306DD9F5375010BA0BBB6FEAB6D1019EC438FEB2C565DC
'use strict';
import template from './correctiveActionCode.html-modified.js';
import controller from './correctiveActionCode.controller';

let correctiveActionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeComponent;
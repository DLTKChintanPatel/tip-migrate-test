// LINT_TAG B9EE75C070EA430892F3AF4F7C23B12505CC936CBB4E2A87B6FA2BA47340C5BD
'use strict';
import template from './caTypeRelCorrectiveAction.html-modified.js';
import controller from './caTypeRelCorrectiveAction.controller';

let caTypeRelCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCorrectiveActionComponent;
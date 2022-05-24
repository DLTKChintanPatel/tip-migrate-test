// LINT_TAG 371E0EBB504CD881AE4A5F3F1BC4F42ED52288001733A5A8C7B4C4ADA62109DE
'use strict';
import template from './correctiveActionModule.html-modified.js';
import controller from './correctiveActionModule.controller';

let correctiveActionModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default correctiveActionModuleComponent;

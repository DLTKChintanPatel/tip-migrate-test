// LINT_TAG 85459F03CF19C2ED11624A9B4CFE8BA789D1CA8F99E33327DC8A4CDE99718885
'use strict';
import template from './chLetterTypeIntroduction.html-modified.js';
import controller from './chLetterTypeIntroduction.controller';

let chLetterTypeIntroductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeIntroductionComponent;

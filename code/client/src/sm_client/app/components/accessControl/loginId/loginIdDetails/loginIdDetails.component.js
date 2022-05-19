// LINT_TAG 654C7CE2D90588BC65978FAEB15C25B5712B49C9411DF6E2768B9453D836D897
'use strict';
import template from './loginIdDetails.html-modified.js';
import controller from './loginIdDetails.controller';

let loginIdDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdDetailsComponent;
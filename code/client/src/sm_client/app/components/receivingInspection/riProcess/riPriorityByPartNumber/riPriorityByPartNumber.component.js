// LINT_TAG 70EB7C9C0F7396B4F85DBD7C6A369A4ECC4A363DDF3108679A7A496B25AA1A4B
'use strict';
import template from './riPriorityByPartNumber.html-modified.js';
import controller from './riPriorityByPartNumberState.controller';

let riPriorityByPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberComponent;
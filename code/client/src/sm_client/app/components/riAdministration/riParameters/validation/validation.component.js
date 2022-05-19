// LINT_TAG 8A892380AB932ADFFEABC5DB9622EA75AF39109028D489FD5B1F6DC173814C15
'use strict';
import template from './validation.html-modified.js';
import controller from './validation.controller';

let validationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default validationComponent;

// LINT_TAG D0172B45CBBD3CDD702FC5CF53642F6575B3D5BB76A3B30F3B31FD207F0A9D13
'use strict';
import template from './eventLocationFormView.html-modified.js';
import controller from './eventLocationFormView.controller';

let eventLocationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationFormViewComponent;

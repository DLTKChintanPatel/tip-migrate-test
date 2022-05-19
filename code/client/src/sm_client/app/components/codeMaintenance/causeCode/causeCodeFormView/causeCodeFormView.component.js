// LINT_TAG 9C13ACEA17B3E5978703348522B84453140612D98CDA66FB0319FE7B744A40B3
'use strict';
import template from './causeCodeFormView.html-modified.js';
import controller from './causeCodeFormView.controller';

let causeCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeFormViewComponent;

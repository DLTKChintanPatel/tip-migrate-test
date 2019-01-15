// LINT_TAG 2F4F187261E7ED2EED04A39816B9FFC251D5A45456701EB07FCE9BCFEBA773B1
'use strict';
import template from './eventLocationFormView.html!text';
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

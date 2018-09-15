// LINT_TAG 28D0101351CE53100F4AF183A70C3B11D857BB6ABAD9C09BBA0537637A615F19
'use strict';
import template from './causeCodeFormView.html!text';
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

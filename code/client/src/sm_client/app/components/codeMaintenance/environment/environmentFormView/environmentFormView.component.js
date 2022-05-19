// LINT_TAG 967FD5D03B6D5EFE455E539A0BC5A74CC2499E4CF8B43B37BED57348B7EE6039
'use strict';
import template from './environmentFormView.html-modified.js';
import controller from './environmentFormView.controller';

let environmentFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentFormViewComponent;

// LINT_TAG 7C44C1126D9C915ABBFA3E62CE6D224999CA07624527C76D57D87B49EC188327
'use strict';
import template from './designAuthorityFormView.html!text';
import controller from './designAuthorityFormView.controller';

let designAuthorityFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityFormViewComponent;

// LINT_TAG DC23ADE7D233D1D38A9A197AFD70A783E25A2680C8241FD325B6A47FE12BE9E9
'use strict';
import template from './keywordFormView.html-modified.js';
import controller from './keywordFormView.controller';

let keywordFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keywordFormViewComponent;

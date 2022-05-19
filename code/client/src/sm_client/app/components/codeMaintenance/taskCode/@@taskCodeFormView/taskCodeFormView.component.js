// LINT_TAG 5ACC80E169DE62DE330E99065CF7961AECA55CD271075365CACCCA1817B64325
'use strict';
import template from './taskCodeFormView.html-modified.js';
import controller from './taskCodeFormView.controller';

let taskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeFormViewComponent;

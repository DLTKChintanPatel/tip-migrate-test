// LINT_TAG 1A738E3A103EEFBF4022F6D02F34E40630F0401F05FD3EB4AB1619C5ACEBB682
'use strict';
import template from './projectFormView.html-modified.js';
import controller from './projectFormView.controller';

let projectFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default projectFormViewComponent;

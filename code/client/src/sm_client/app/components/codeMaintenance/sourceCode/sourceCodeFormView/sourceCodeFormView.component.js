// LINT_TAG 7D2AC90F8E428AF3339CA5BA13639FBE242968D70F25CD90B9532FD7B1C17338
'use strict';
import template from './sourceCodeFormView.html!text';
import controller from './sourceCodeFormView.controller';

let sourceCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeFormViewComponent;

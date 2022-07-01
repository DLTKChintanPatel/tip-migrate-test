// LINT_TAG 9AFFC489EB7EC2D8257C5F813BE331E68C13EC5183BAB0CF2BCB15231D5F082C
'use strict';
import template from './mdTaskCodeFormView.html-modified.js';
import controller from './mdTaskCodeFormView.controller';

let mdTaskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdTaskCodeFormViewComponent;

// LINT_TAG A57E88C940566769AF03EB8D5EAD8D819C1E4FD119DD4EE5176775310CDE7EFF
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

// LINT_TAG A57E88C940566769AF03EB8D5EAD8D819C1E4FD119DD4EE5176775310CDE7EFF
'use strict';
import template from './dmTaskCodeFormView.html!text';
import controller from './dmTaskCodeFormView.controller';

let dmTaskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskCodeFormViewComponent;

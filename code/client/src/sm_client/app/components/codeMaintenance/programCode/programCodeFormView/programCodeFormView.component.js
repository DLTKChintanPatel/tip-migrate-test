// LINT_TAG F8A2DD260B5B92F5335C59A57F83A6A29C3FA1B83A420A546B2022211D5A13EA
'use strict';
import template from './programCodeFormView.html!text';
import controller from './programCodeFormView.controller';

let programCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeFormViewComponent;

// LINT_TAG C11BDF12818410040EC316B41229F10F3D59EBBCA1F3B368C9FAF318F03524DC
'use strict';
import template from './processCodeFormView.html!text';
import controller from './processCodeFormView.controller';

let processCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeFormViewComponent;

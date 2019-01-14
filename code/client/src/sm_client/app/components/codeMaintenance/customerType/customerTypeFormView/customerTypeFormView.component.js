// LINT_TAG 892B07F683C20F2CEF2C5F220117877F7740C323F50A25C2A7EF2F98577590E7
'use strict';
import template from './customerTypeFormView.html!text';
import controller from './customerTypeFormView.controller';

let customerTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeFormViewComponent;

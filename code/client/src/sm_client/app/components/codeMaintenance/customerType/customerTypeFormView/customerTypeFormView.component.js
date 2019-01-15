// LINT_TAG 6EEE32E943F8EC58F0A1FB619F11700285C285A09409D9472F2C041728692B2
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

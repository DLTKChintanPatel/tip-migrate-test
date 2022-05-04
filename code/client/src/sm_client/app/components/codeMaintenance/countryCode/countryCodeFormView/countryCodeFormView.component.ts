// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
'use strict';
// var template = require('./countryCodeFormView.html!text');
import template from './countryCodeFormView.html!text'
import controller from './countryCodeFormView.controller';

let countryCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default countryCodeFormViewComponent;

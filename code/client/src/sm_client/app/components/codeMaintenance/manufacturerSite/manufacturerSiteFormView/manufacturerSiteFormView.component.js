// LINT_TAG 9338D6EA8C5CC63289CF15E04BE9EFEFC2085414C2F1FB97D83C9E9A8E1749E8
'use strict';
import template from './manufacturerSiteFormView.html-modified.js';
import controller from './manufacturerSiteFormView.controller';

let manufacturerSiteFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteFormViewComponent;

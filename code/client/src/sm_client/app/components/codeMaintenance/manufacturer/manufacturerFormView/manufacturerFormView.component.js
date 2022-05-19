// LINT_TAG 1E064F93ABF31B07BCD08AA7545D05A24BA3094A6B4434521959A21DE201F91B
'use strict';
import template from './manufacturerFormView.html-modified.js';
import controller from './manufacturerFormView.controller';

let manufacturerFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerFormViewComponent;

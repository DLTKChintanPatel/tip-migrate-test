// LINT_TAG 350454BC551D9749F37277DBF28F94CB94435DFC1B567194A3ED7EE4591F799C
'use strict';
import template from './manufacturerSiteQuery.html-modified.js';
import controller from './manufacturerSiteQuery.controller';

let manufacturerSiteQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteQueryComponent;

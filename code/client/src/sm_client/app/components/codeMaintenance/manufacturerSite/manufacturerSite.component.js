// LINT_TAG 3A6D085AEEA8EF7CF4913A4A0638778DA0D8D05789133367BF3350BF251CB5A8
'use strict';
import template from './manufacturerSite.html-modified.js';
import controller from './manufacturerSiteState.controller';

let manufacturerSiteComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteComponent;
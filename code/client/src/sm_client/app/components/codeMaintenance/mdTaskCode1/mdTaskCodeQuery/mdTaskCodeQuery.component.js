// LINT_TAG B0CAC80C82E2A6C18ACCFDA0B58B95D43B0C433CB7940ACAFC2735F6E982E64
'use strict';
import template from './mdTaskCodeQuery.html-modified.js';
import controller from './mdTaskCodeQuery.controller';

let mdTaskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdTaskCodeQueryComponent;

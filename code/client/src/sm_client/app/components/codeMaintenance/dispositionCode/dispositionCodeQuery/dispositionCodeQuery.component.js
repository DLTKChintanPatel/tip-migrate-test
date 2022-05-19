// LINT_TAG 72DC5FC0C88ED2A8964D2C6D8B80C53089713B8B69D4B6799018BC27C362B852
'use strict';
import template from './dispositionCodeQuery.html-modified.js';
import controller from './dispositionCodeQuery.controller';

let dispositionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeQueryComponent;

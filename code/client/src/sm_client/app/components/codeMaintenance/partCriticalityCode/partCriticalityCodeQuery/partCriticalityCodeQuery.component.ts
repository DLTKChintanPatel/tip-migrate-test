// LINT_TAG 49B55A2F399CE9D276594836125A1C8D5588EAAC500A1B9549679FE8CAED6757
'use strict';
import template from './partCriticalityCodeQuery.html-modified.js';
import controller from './partCriticalityCodeQuery.controller';

let partCriticalityCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partCriticalityCodeQueryComponent;

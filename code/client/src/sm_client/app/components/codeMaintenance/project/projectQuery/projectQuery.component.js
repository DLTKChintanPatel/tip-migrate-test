// LINT_TAG 87F93F4BA7B774D9BCCDC287638AC1D19DE3BA2CF12073B5995A487159BB8F4F
'use strict';
import template from './projectQuery.html-modified.js';
import controller from './projectQuery.controller';

let projectQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default projectQueryComponent;

// LINT_TAG B4B8F55682133F4AD8F2F56ED77A590DC160D45E458B5D373764984BB341C69D
'use strict';
import template from './itemMasterOpportunityCount.html-modified.js';
import controller from './itemMasterOpportunityCount.controller';

let itemMasterOpportunityCountComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterOpportunityCountComponent;

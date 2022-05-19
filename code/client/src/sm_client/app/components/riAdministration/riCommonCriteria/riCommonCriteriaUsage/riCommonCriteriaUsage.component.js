// LINT_TAG 6566050961A61042638FB36024679263886EF3E1429C7022758D4A9E3BF01499
'use strict';
import template from './riCommonCriteriaUsage.html-modified.js';
import controller from './riCommonCriteriaUsage.controller';

let riCommonCriteriaUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaUsageComponent;

'use strict';
import template from './specificCriteriaUsage.html-modified.js';
import controller from './specificCriteriaUsage.controller';

let specificCriteriaUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCriteriaUsageComponent;

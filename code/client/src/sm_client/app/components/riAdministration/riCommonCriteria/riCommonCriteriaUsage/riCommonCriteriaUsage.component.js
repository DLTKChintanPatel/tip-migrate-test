'use strict';
import template from './riCommonCriteriaUsage.html!text';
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

// LINT_TAG 5B0E74192184EC44101D2ADC2309173624DE1C35EF2E2068BEFCD330C5B252AA
'use strict';
import template from './riSpecificCriteriaUsage.html-modified.js';
import controller from './riSpecificCriteriaUsage.controller';

let riSpecificCriteriaUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSpecificCriteriaUsageComponent;

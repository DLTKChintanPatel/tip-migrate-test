// LINT_TAG D02DE22AA5AA97DE1D6D336626C7FF21C3263B404F377DA8F8BED934EF26F06F
'use strict';
import template from './manufacturerSiteQuery.html!text';
import controller from './manufacturerSiteQuery.controller';

let manufacturerSiteQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteQueryComponent;

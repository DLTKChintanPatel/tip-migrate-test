// LINT_TAG D0656DC5E34919F2B67702D58A38745C189AD8B16FB23553B1F065841491DC62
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

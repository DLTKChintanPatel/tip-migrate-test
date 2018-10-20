// LINT_TAG 33AD4002B340279398DDD1A1C4E8E42CAC4D1EAAD209FD1D8CB9A2624A543002
'use strict';
import template from './commodityCodeQuery.html!text';
import controller from './commodityCodeQuery.controller';

let commodityCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeQueryComponent;

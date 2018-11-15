// LINT_TAG 45FD963AEE6BA4A0B3E89C000A2D07A0E112A7E6BD41D597E762A15D9289C1D8
'use strict';
import template from './amCommonCriteriaQuery.html!text';
import controller from './amCommonCriteriaQuery.controller';

let amCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaQueryComponent;

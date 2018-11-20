// LINT_TAG AEA3624E775B8CFE9AAC647DF1A34A658D444E951E1DF3B64CEBFAB5190D1598
'use strict';
import template from './amTypeCriteria.html!text';
import controller from './amTypeCriteria.controller';

let amTypeCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCriteriaComponent;

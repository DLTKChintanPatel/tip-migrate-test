// LINT_TAG 3B1074FB78BA1A76A211439A1E7AE9F9F3FC909696C077683C6B4E64A5C8159E
'use strict';
import template from './amCommonCriteriaList.html!text';
import controller from './amCommonCriteriaList.controller';

let amCommonCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaListComponent;

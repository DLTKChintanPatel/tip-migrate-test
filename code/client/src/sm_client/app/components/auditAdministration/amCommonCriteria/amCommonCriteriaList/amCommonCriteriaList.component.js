// LINT_TAG 96F7E90D784F1AEA0001CE8F0A82AE148E747DCD0092930F49EEF4EECA7E896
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

'use strict';
import template from './ipCommonCriteria.html-modified.js';
import controller from './ipCommonCriteriaState.controller';

let ipCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipCommonCriteriaComponent;

'use strict';
import template from './specificCriteria.html-modified.js';
import controller from './specificCriteriaState.controller';

let specificCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCriteriaComponent;
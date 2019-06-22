'use strict';
import template from './specificCriteria.html!text';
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
'use strict';
import template from './ipCommonCriteria.html!text';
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

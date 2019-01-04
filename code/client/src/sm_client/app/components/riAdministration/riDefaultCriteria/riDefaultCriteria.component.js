'use strict';
import template from './riDefaultCriteria.html!text';
import controller from './riDefaultCriteriaState.controller';

let riDefaultCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riDefaultCriteriaComponent;
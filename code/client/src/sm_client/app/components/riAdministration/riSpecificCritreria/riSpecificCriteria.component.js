'use strict';
import template from './riSpecificCriteria.html-modified.js';
import controller from './riSpecificCriteriaState.controller';

let riSpecificCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSpecificCriteriaComponent;
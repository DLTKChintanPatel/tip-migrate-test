'use strict';
import template from './riDefaultCriteria.html-modified.js';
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
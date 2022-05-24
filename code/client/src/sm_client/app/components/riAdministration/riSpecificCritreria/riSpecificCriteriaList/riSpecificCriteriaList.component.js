'use strict';
import template from './riSpecificCriteriaList.html-modified.js';
import controller from './riSpecificCriteriaList.controller';

let riSpecificCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSpecificCriteriaListComponent;

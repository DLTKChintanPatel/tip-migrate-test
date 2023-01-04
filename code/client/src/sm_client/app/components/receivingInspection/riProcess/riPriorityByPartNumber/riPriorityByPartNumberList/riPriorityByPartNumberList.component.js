// LINT_TAG 8C8D5DE6FA540FAD22A15E4617590C0EBC3081BB9F7D8B49420D921159F215D7
'use strict';
import template from './riPriorityByPartNumberList.html-modified.js';
import controller from './riPriorityByPartNumberList.controller';

let riPriorityByPartNumberListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberListComponent;

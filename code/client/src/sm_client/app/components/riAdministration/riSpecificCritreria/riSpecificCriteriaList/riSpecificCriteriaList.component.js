'use strict';
import template from './riSpecificCriteriaList.html!text';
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

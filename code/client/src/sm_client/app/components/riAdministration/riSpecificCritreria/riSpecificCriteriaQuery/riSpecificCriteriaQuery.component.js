'use strict';
import template from './riSpecificCriteriaQuery.html';
import controller from './riSpecificCriteriaQuery.controller';

let riSpecificCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSpecificCriteriaQueryComponent;

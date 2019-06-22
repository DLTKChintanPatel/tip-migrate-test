'use strict';
import template from './specificCriteriaQuery.html!text';
import controller from './specificCriteriaQuery.controller';

let specificCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCriteriaQueryComponent;

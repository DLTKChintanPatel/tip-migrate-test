'use strict';
import template from './specificCriteriaList.html';
import controller from './specificCriteriaList.controller';

let specificCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCriteriaListComponent;

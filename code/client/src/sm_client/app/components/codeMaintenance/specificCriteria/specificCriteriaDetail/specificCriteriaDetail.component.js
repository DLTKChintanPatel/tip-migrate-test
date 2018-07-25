'use strict';
import template from './specificCriteriaDetail.html!text';
import controller from './specificCriteriaDetail.controller';

let specificCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCriteriaDetailComponent;

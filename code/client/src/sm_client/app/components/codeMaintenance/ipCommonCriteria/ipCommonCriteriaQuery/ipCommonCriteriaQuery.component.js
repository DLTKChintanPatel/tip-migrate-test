'use strict';
import template from './ipCommonCriteriaQuery.html!text';
import controller from './ipCommonCriteriaQuery.controller';

let ipCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipCommonCriteriaQueryComponent;

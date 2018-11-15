// LINT_TAG 697464885AE594017892136C645240C14C70C81C77FA308390CEEA27A7A0978E
'use strict';
import template from './amCommonCriteriaQuery.html!text';
import controller from './amCommonCriteriaQuery.controller';

let amCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaQueryComponent;

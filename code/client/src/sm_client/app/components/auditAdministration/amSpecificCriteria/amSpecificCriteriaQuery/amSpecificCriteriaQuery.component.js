// LINT_TAG F84DA9862B7B0A95A9AD58412C596451A5794A5B3EFBC5BFF8E658C4E839460D
'use strict';
import template from './amSpecificCriteriaQuery.html!text';
import controller from './amSpecificCriteriaQuery.controller';

let amSpecificCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaQueryComponent;

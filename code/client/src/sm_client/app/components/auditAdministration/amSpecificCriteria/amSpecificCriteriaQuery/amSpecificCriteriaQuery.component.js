// LINT_TAG 62C8A9F006787739F841206C4D7159E0FB6E6F50BFEE63AC3836C80E820BB72E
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

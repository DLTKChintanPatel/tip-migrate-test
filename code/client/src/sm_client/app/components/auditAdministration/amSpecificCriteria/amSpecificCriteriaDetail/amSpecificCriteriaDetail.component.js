// LINT_TAG E572981C4A2FD081708DF7E24E5D298E6E82D32466BB201B2E8BF32C489D11A7
'use strict';
import template from './amSpecificCriteriaDetail.html!text';
import controller from './amSpecificCriteriaDetail.controller';

let amSpecificCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaDetailComponent;

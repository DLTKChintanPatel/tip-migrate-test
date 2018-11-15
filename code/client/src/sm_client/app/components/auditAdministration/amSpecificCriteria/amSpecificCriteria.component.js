// LINT_TAG 4B822344C47EF44F6E330A629345A8BB1F00B40B21E6E3B9F5B4309E1DF6839F
'use strict';
import template from './amSpecificCriteria.html!text';
import controller from './amSpecificCriteriaState.controller';

let amSpecificCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaComponent;

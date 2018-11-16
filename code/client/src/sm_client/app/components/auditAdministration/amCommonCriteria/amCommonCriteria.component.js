// LINT_TAG 5327F1999D76AA3B0F02E0E57696D0B8E1106A971095000EA0184FA785817275
'use strict';
import template from './amCommonCriteria.html!text';
import controller from './amCommonCriteriaState.controller';

let amCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaComponent;

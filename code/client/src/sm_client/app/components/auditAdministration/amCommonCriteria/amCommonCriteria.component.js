// LINT_TAG 5800797126C5C7E1F216CC9180F12F91CC3C0C1D4F929D975A3030915969EA40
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

// LINT_TAG 4CB1B89D264A39856FA87F8F68C823B2A4D4E6AD07EE72B5F69E275DE9F6B450
'use strict';
import template from './amCommonCriteriaDetail.html!text';
import controller from './amCommonCriteriaDetail.controller';

let amCommonCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaDetailComponent;

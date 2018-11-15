// LINT_TAG D1F7EC5E1BE650E1E8013F5FB832DA9A92BD0655A3B27F0BCCB4C28C8FE935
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

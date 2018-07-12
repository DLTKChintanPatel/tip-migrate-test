'use strict';
import template from './ipCommonCriteriaCommonCriteria.html!text';
import controller from './ipCommonCriteriaCommonCriteria.controller';

let ipCommonCriteriaCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipCommonCriteriaCommonCriteriaComponent;

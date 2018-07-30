'use strict';

import template from './commodityToCommonCriteria.html!text';
import controller from './commodityToCommonCriteria.controller';

let commodityToCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityToCommonCriteriaComponent;

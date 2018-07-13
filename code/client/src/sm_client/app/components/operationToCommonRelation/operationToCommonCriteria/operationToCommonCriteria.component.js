'use strict';

import template from './operationToCommonCriteria.html!text';
import controller from './operationToCommonCriteria.controller';

let operationToCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationToCommonCriteriaComponent;

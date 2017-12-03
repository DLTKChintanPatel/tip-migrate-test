'use strict';

import template from './sourceNcCriteriaSelect.html!text';
import controller from './sourceNcCriteriaSelect.controller';

let sourceNcCriteriaSelectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceNcCriteriaSelectComponent;
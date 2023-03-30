'use strict';

import template from './sourceNcCriteriaSelect.html-modified.js';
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
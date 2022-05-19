'use strict';

import template from './specificCalibrationCriteria.html-modified.js';
import controller from './specificCalibrationCriteria.controller';

let specificCalibrationCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCalibrationCriteriaComponent;

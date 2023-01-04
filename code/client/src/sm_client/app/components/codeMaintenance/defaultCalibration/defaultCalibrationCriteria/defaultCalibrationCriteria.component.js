'use strict';

import template from './defaultCalibrationCriteria.html-modified.js';
import controller from './defaultCalibrationCriteria.controller';

let defaultCalibrationCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defaultCalibrationCriteriaComponent;

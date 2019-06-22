'use strict';

import template from './defaultCalibrationCriteria.html!text';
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

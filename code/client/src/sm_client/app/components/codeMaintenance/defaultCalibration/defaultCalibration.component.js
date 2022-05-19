'use strict';
import template from './defaultCalibration.html-modified.js';
import controller from './defaultCalibrationState.controller';

let defaultCalibrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defaultCalibrationComponent;

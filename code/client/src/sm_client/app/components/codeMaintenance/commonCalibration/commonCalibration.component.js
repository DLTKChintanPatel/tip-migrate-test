'use strict';
import template from './commonCalibration.html-modified.js';
import controller from './commonCalibrationState.controller';

let commonCalibrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commonCalibrationComponent;

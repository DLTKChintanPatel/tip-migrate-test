'use strict';
import template from './specificCalibration.html-modified.js';
import controller from './specificCalibrationState.controller';

let specificCalibrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCalibrationComponent;

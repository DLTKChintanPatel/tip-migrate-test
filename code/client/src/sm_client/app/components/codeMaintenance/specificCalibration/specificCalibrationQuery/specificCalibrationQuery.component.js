'use strict';
import template from './specificCalibrationQuery.html-modified.js';
import controller from './specificCalibrationQuery.controller';

let specificCalibrationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCalibrationQueryComponent;

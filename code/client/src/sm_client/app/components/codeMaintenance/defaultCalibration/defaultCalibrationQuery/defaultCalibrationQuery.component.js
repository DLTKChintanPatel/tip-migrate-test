'use strict';
import template from './defaultCalibrationQuery.html-modified.js';
import controller from './defaultCalibrationQuery.controller';

let defaultCalibrationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defaultCalibrationQueryComponent;

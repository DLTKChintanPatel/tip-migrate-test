'use strict';
import template from './commonCalibrationQuery.html-modified.js';
import controller from './commonCalibrationQuery.controller';

let commonCalibrationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commonCalibrationQueryComponent;

'use strict';
import template from './defaultCalibrationList.html-modified.js';
import controller from './defaultCalibrationList.controller';

let defaultCalibrationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defaultCalibrationListComponent;

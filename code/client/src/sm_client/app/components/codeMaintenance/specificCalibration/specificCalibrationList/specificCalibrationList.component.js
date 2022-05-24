'use strict';
import template from './specificCalibrationList.html-modified.js';
import controller from './specificCalibrationList.controller';

let specificCalibrationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCalibrationListComponent;

'use strict';
import template from './defaultCalibrationDetail.html-modified.js';
import controller from './defaultCalibrationDetail.controller';

let defaultCalibrationDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defaultCalibrationDetailComponent;

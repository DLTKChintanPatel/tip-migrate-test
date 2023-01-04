'use strict';
import template from './commonCalibrationDetail.html-modified.js';
import controller from './commonCalibrationDetail.controller';

let commonCalibrationDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commonCalibrationDetailComponent;

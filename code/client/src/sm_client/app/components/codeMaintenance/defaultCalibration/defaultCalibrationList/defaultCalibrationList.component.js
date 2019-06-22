'use strict';
import template from './defaultCalibrationList.html!text';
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

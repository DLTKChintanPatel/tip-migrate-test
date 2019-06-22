'use strict';
import template from './commonCalibrationList.html!text';
import controller from './commonCalibrationList.controller';

let commonCalibrationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commonCalibrationListComponent;

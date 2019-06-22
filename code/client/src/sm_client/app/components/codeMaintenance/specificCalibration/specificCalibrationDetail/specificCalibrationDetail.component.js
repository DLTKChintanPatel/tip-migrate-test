'use strict';
import template from './specificCalibrationDetail.html!text';
import controller from './specificCalibrationDetail.controller';

let specificCalibrationDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCalibrationDetailComponent;

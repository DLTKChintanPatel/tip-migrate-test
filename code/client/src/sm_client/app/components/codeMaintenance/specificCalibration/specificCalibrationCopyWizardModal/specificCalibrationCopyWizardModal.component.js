'use strict';
import template from './specificCalibrationCopyWizardModal.html!text';
import controller from './specificCalibrationCopyWizardModal.controller';

let specificCalibrationCopyWizardModalComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCalibrationCopyWizardModalComponent;

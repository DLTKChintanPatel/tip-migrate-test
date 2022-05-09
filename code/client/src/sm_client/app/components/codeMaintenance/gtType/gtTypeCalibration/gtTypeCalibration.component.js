'use strict';

import template from './gtTypeCalibration.html';
import controller from './gtTypeCalibration.controller';

let gtTypeCalibrationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtTypeCalibrationComponent;
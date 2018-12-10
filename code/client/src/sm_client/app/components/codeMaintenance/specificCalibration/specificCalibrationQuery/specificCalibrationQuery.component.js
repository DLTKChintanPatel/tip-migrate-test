'use strict';

<<<<<<< HEAD
import template from './commodityToCommonQuery.html!text';
import controller from './commodityToCommonQuery.controller';

let commodityToCommonQueryComponent = function(){
=======
import template from './specificCalibrationQuery.html!text';
import controller from './specificCalibrationQuery.controller';

let specificCalibrationQueryComponent = function(){
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

<<<<<<< HEAD
export default commodityToCommonQueryComponent;
=======
export default specificCalibrationQueryComponent;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1

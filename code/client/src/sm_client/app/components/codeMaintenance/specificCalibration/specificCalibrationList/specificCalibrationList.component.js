'use strict';

<<<<<<< HEAD
import template from './commodityToCommonList.html!text';
import controller from './commodityToCommonList.controller';

let commodityToCommonListComponent = function(){
=======
import template from './specificCalibrationList.html!text';
import controller from './specificCalibrationList.controller';

let specificCalibrationListComponent = function(){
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
export default commodityToCommonListComponent;
=======
export default specificCalibrationListComponent;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1

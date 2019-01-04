// LINT_TAG 2E7AE12F6B483908987B2C3368159CE4D0FC4371B5B53CA0AE9CE3D0DCAD9B7C
'use strict';
import template from './assetRepairFormView.html!text';
import controller from './assetRepairFormView.controller';

let assetRepairFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetRepairFormViewComponent;

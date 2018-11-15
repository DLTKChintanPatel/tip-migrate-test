// LINT_TAG 715F733AA007C28A8BB0C030F9A8C4553501E2DCA557392D0CAE02E0248EB96B
'use strict';
import template from './assetStatus.html!text';
import controller from './assetStatus.controller';

let assetStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusComponent;

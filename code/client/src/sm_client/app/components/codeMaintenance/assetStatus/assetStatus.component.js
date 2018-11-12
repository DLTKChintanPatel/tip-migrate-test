// LINT_TAG A3BC7FDD6BDC096F87ABF892A0CB8C6255FA86F4BB28AAAD3E4CE931208D8BB4
'use strict';
import template from './assetStatus.html!text';
import controller from './assetStatusState.controller';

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
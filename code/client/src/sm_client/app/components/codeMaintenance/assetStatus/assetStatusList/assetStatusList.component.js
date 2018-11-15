// LINT_TAG 72C99703D10D3AA57CEC9F5A7AD8573498F1317A7913A17966341256A9E8EAAF
'use strict';
import template from './assetStatusList.html!text';
import controller from './assetStatusList.controller';

let assetStatusListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusListComponent;

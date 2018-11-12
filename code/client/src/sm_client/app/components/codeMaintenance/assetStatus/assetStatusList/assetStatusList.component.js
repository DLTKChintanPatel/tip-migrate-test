// LINT_TAG F158201599286D1F4C4E1865FB7E62CF5220D3A001A975E4CA85E420E56CCB37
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

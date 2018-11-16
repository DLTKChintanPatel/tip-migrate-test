// LINT_TAG 1969804747C94EA79D8F5893F6E035BCA4BE2BDCC3F9F2D4B3D6A473745820A1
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

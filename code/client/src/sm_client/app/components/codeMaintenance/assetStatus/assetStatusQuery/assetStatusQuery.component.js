// LINT_TAG 2EC2D655C31B992A89DBC6617A7BFAB699A80A434DF0FD8A3CD59C4B186A8B67
'use strict';
import template from './assetStatusQuery.html!text';
import controller from './assetStatusQuery.controller';

let assetStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusQueryComponent;

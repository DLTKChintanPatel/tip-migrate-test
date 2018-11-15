// LINT_TAG 1C080A051841D5CDCB73821987F1C9F1EE638618A045731D95B46349DB4A5A4A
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

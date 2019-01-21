// LINT_TAG 4BE6C1EA4EEE5E2EE6F190C1325E9837EEF200770E89CD2FF4F0ECABE8A3BA0E
'use strict';
import template from './processCodeList.html!text';
import controller from './processCodeList.controller';

let processCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeListComponent;

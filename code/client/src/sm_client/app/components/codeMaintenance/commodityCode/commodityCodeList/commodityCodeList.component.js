// LINT_TAG 8B9ACDDE13BB3A659CC832343208B52E816A2E5A1BF058436DDFDBF12C4D7FFD
'use strict';
import template from './commodityCodeList.html!text';
import controller from './commodityCodeList.controller';

let commodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeListComponent;

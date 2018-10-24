// LINT_TAG 2B19ED86D2383F39A69B2EB484C31E9C7BF8A009EA168286DA78CE0CC240B63B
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

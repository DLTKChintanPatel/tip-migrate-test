// LINT_TAG 5289A5193EFC90C161FBF3CA01D3682D22729EA42730D69701BB8EFE85BA9C79
'use strict';
import template from './chProcessReportTypeList.html!text';
import controller from './chProcessReportTypeList.controller';

let chProcessReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeListComponent;
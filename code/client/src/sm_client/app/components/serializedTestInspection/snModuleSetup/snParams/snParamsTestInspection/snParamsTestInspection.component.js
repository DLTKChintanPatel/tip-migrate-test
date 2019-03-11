// LINT_TAG 20D1FBD32D6081459313FDDB3E717AA20F713956EA821A90AD0AA5D101CBAEB9
'use strict';
import template from './snParamsTestInspection.html!text';
import controller from './snParamsTestInspection.controller';

let snParamsTestInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsTestInspectionComponent;

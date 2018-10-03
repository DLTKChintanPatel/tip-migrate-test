// LINT_TAG 8B87D98A8813EB25553A501056EC836061EDF6099F58DB701640C3E78F6F22A9
'use strict';
import template from './taskCodeList.html!text';
import controller from './taskCodeList.controller';

let taskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeListComponent;

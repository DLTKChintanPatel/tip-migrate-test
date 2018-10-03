// LINT_TAG 30A3D7EB62AFAAC3DE2E2AC1D839BCDC21B46F77094973814F7FD41468BBC77C
'use strict';
import template from './taskCode.html!text';
import controller from './taskCode.controller';

let taskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeComponent;
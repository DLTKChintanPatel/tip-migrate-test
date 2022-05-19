// LINT_TAG 58704FA93C461A539FFA624B4406B77967DCCEF57A5B50DDB08366660DAB5455
'use strict';
import template from './snParamsOperationRoutes.html-modified.js';
import controller from './snParamsOperationRoutes.controller';

let snParamsOperationRoutesComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsOperationRoutesComponent;

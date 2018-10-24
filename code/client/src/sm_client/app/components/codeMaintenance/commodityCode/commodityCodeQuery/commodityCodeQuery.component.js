// LINT_TAG 542B4355677537C38F4CF3101CB04B549DEBD6ABCC2E15C955F456D107F5A3F2
'use strict';
import template from './commodityCodeQuery.html!text';
import controller from './commodityCodeQuery.controller';

let commodityCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeQueryComponent;

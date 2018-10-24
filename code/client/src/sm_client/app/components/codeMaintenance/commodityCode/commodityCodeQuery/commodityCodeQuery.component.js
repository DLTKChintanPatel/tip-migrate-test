// LINT_TAG 53E5F142BA7CC32BB2A030830103E921AFC3FD0BDC571D56476824D3DDD66E71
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

// LINT_TAG 400730CFE6664FCCAC84F5995ED4C8239A3F7ED136345F0BFCD5F5E83C8D3DCA
'use strict';
import template from './snParamsCodeUsage.html-modified.js';
import controller from './snParamsCodeUsage.controller';

let snParamsCodeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsCodeUsageComponent;

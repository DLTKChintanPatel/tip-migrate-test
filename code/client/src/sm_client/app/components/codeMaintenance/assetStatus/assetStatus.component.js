// LINT_TAG 7871CAE068E3A7195455162D0830B9394C1CDF1D9D0D810BD23BE4C21FEB1D88
'use strict';
import template from './assetStatus.html!text';
import controller from './assetStatus.controller';

let assetStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusComponent;

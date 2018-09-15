// LINT_TAG 65A2B4445C98145B22982EC12EB6BB83BF2337AD3F6156E1A69809B370D60373
'use strict';
import template from './itemMasterQuery.html!text';
import controller from './itemMasterQuery.controller';

let itemMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterQueryComponent;

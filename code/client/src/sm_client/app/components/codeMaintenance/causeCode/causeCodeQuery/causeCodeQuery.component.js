// LINT_TAG C0D1692A573747F44DAE0623D66467F9F0D21F6221F670DDE34B1E6DF51113BD
'use strict';
import template from './causeCodeQuery.html!text';
import controller from './causeCodeQuery.controller';

let causeCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeQueryComponent;

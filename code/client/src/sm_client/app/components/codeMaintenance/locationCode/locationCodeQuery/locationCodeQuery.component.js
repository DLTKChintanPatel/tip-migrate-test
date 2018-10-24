// LINT_TAG FDAE0F332BA730593F6044AC36F1A2CD8C8D3CF910454F11BB50446A2188846D
'use strict';
import template from './locationCodeQuery.html!text';
import controller from './locationCodeQuery.controller';

let locationCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeQueryComponent;

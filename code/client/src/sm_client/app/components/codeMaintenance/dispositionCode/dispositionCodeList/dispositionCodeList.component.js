// LINT_TAG 31DD1E3BDA8824FAE0F7C2AEC739BF6B234EED18CD14E2EA1CB19998B9A1D55C
'use strict';
import template from './dispositionCodeList.html!text';
import controller from './dispositionCodeList.controller';

let dispositionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeListComponent;

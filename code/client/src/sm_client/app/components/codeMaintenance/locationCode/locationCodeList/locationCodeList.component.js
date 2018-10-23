// LINT_TAG F24794C872E9235903DD789FB16ABB64D3ADFF880905A35C35C25EFBAEFE88A
'use strict';
import template from './locationCodeList.html!text';
import controller from './locationCodeList.controller';

let locationCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeListComponent;

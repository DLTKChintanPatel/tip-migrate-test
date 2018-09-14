// LINT_TAG C0098C025E0A3D678A8B5B01266EC4B71E8537C98A6BA325697413F47E23AB5D
'use strict';
import template from './causeCodeList.html!text';
import controller from './causeCodeList.controller';

let causeCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeListComponent;

// LINT_TAG 9DF5ECF0D38A00EFDEE72AFB5D5A7223DB63DB5216B5C01DA81CF4C3D21E9310
'use strict';
import template from './amPartGroupToCommonCrit.html!text';
import controller from './amPartGroupToCommonCrit.controller';

let amPartGroupToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupToCommonCritComponent;
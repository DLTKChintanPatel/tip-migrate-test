// LINT_TAG 2A35C003EAF5E1BB341CC0088D7806D416906EA996D41E7183A67E98B920A93B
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
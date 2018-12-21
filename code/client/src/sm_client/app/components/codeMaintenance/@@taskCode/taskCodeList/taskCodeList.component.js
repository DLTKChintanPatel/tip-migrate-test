// LINT_TAG 64D19512BB70DE15E40101166F8F1E6C5B900BB8D098A7E90CB8DDFF5EE89E3A
'use strict';
import template from './taskCodeList.html!text';
import controller from './taskCodeList.controller';

let taskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeListComponent;

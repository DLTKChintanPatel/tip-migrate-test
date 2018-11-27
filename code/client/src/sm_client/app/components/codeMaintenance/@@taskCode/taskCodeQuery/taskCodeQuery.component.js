// LINT_TAG 7129E206EE9CC872E99CE8F6C33607EDC03636C66EADFDED3D64EAC8D1ABE2F9
'use strict';
import template from './taskCodeQuery.html!text';
import controller from './taskCodeQuery.controller';

let taskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeQueryComponent;

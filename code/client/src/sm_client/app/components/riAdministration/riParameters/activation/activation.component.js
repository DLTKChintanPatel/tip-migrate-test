// LINT_TAG 51289A0851CE9CCCC7F162A4451F119D912514EB90FB7764FAE4F7C2BA664E82
'use strict';
import template from './activation.html-modified.js';
import controller from './activation.controller';

let activationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default activationComponent;

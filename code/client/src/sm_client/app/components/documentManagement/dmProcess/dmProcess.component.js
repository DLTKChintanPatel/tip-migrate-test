// LINT_TAG 43E5CC6326798B9C7F4F86B99FBC763DA19D13095A78715CD182BCA50DAD55F5
'use strict';
import template from './dmProcess.html-modified.js';
import controller from './dmProcessState.controller';

let dmProcessComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmProcessComponent;
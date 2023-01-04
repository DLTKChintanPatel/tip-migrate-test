// LINT_TAG 8AF4351B66C91F3442537734FB9660738BC8C39710C938B96A2D565CDC957567
'use strict';
import template from './transferIn.html-modified.js';
import controller from './transferIn.controller';

let transferInComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default transferInComponent;

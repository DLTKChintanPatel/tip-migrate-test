// LINT_TAG 4359FC41F62ED51CA658AD3FD0D10ADE7F0706B52EF498230D74ED577A12190F
'use strict';
import template from './intervalType.html-modified.js';
import controller from './intervalType.controller';

let intervalTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default intervalTypeComponent;

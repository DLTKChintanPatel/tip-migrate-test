// LINT_TAG 321F6440C45914BEC23E1C5EB7A4EDA0D5B0BA596586CDC1BCF58148264A3657
'use strict';
import template from './intervalTypeQuery.html-modified.js';
import controller from './intervalTypeQuery.controller';

let intervalTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default intervalTypeQueryComponent;

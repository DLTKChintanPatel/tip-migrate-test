// LINT_TAG 6D13CB3208B007DC513A9268AF8500239E4EF4DD314503506450F8EA755AE49F
'use strict';
import template from './tmPersonnelType.html-modified.js';
import controller from './tmPersonnelType.controller';

let tmPersonnelTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeComponent;
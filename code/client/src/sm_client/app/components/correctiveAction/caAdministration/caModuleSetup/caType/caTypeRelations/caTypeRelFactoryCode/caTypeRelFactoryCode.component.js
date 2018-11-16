// LINT_TAG 7ABC8175E08D565A24DA6132EAA17C2E3FF76CA81BF784F98BD1A976544AC1CE
'use strict';
import template from './caTypeRelFactoryCode.html!text';
import controller from './caTypeRelFactoryCode.controller';

let caTypeRelFactoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelFactoryCodeComponent;
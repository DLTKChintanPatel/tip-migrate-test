// LINT_TAG D50485F03E456482B677C2C43C25342106978980D8E5FF7E1173C3CDCA30A837
'use strict';
import template from './serialNumAssignmentsQuery.html-modified.js';
import controller from './serialNumAssignmentsQuery.controller';

let serialNumAssignmentsQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default serialNumAssignmentsQueryComponent;

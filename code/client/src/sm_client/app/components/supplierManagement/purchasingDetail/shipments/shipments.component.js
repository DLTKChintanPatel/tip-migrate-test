// LINT_TAG F927E0318A1262481F7F9B31512BA0C028F8016FD1AF42E3F124464D1592D411
'use strict';
import template from './shipments.html-modified.js';
import controller from './shipments.controller';

let shipmentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default shipmentsComponent;
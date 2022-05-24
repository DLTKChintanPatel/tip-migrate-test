// LINT_TAG E607099073EE736F443F944CFEC1771C309029F8FD9A1BF03FD1AE8671C664FB
'use strict';
import template from './gtMasterIdentification.html-modified.js';
import controller from './gtMasterIdentification.controller';

let gtMasterIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtMasterIdentificationComponent;

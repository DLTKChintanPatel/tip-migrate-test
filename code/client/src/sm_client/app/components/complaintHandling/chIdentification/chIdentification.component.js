// LINT_TAG E858E765DE9EEAE8B54BA5A4DCC2479BB9F97788A29444443F20CBF5993D7EFA
'use strict';
import template from './chIdentification.html-modified.js';
import controller from './chIdentification.controller';

let chIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chIdentificationComponent;

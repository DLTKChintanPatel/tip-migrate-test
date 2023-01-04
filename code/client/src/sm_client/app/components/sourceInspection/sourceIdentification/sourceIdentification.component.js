'use strict';
import template from './sourceIdentification.html-modified.js';
import controller from './sourceIdentification.controller';

let sourceIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceIdentificationComponent;

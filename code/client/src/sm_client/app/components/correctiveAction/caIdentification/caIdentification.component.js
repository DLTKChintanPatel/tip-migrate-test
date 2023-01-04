'use strict';
import template from './caIdentification.html-modified.js';
import controller from './caIdentification.controller';

let caIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caIdentificationComponent;

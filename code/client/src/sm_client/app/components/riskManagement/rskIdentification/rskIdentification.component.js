'use strict';
import template from './rskIdentification.html-modified.js';
import controller from './rskIdentification.controller';

let rskIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskIdentificationComponent;

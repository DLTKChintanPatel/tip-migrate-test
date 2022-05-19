'use strict';
import template from './ncIdentification.html-modified.js';
import controller from './ncIdentification.controller';

let ncIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncIdentificationComponent;

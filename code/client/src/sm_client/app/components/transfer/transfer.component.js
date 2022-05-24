'use strict';
import template from './transfer.html-modified.js';
import controller from './transfer.controller';

let transferComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default transferComponent;

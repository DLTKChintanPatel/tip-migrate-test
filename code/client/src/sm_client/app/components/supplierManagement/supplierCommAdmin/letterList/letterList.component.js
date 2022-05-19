'use strict';
import template from './letterList.html-modified.js';
import controller from './letterList.controller';

let letterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default letterListComponent;
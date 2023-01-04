'use strict';
import template from './introduction.html-modified.js';
import controller from './introduction.controller';

let introductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default introductionComponent;
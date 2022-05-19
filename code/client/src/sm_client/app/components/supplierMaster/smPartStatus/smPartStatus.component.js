'use strict';
import template from './smPartStatus.html-modified.js';
import controller from './smPartStatus.controller';

let smPartStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smPartStatusComponent;

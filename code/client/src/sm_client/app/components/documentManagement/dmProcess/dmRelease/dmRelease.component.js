'use strict';
import template from './dmRelease.html-modified.js';
import controller from './dmRelease.controller';

let dmReleaseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmReleaseComponent;
'use strict';
import template from './documentViewerQuery.html-modified.js';
import controller from './documentViewerQuery.controller';

let documentViewerQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default documentViewerQueryComponent;

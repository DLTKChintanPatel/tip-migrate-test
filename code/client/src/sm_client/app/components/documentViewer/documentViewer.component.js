'use strict';
import template from './documentViewer.html-modified.js';
import controller from './documentViewerState.controller';

let documentViewerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default documentViewerComponent;
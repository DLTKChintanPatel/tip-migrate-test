'use strict';
import template from './documentViewer.html!text';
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
'use strict';
import template from './documentViewerList.html!text';
import controller from './documentViewerList.controller';

let documentViewerListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default documentViewerListComponent;

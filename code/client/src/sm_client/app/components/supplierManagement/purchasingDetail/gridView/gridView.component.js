'use strict';
import template from './gridView.html-modified.js';
import controller from './gridView.controller';

let gridViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gridViewComponent;
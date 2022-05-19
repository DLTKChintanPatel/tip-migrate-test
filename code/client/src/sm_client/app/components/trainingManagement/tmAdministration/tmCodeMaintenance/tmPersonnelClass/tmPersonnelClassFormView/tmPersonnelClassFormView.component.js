'use strict';
import template from './tmPersonnelClassFormView.html-modified.js';
import controller from './tmPersonnelClassFormView.controller';

let tmPersonnelClassFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelClassFormViewComponent;

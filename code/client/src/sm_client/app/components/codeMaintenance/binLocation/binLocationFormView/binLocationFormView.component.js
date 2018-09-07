'use strict';
import template from './binLocationFormView.html!text';
import controller from './binLocationFormView.controller';

let binLocationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default binLocationFormViewComponent;

'use strict';
import template from './smStatusUpdate.html-modified.js';
import controller from './smStatusUpdate.controller';

let smStatusUpdateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smStatusUpdateComponent;

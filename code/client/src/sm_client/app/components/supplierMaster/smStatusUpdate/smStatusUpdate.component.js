'use strict';
import template from './smStatusUpdate.html';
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

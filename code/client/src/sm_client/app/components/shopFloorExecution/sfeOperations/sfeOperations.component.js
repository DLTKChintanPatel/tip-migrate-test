'use strict';
import template from './sfeOperations.html!text';
import controller from './sfeOperations.controller';

let sfeOperationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeOperationsComponent;

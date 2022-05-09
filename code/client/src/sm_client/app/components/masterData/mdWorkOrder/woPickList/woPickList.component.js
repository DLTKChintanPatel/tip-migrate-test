'use strict';
import template from './woPickList.html';
import controller from './woPickList.controller';

let woPickListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woPickListComponent;

'use strict';
import template from './woList.html';
import controller from './woList.controller';

let woListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woListComponent;

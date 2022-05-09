'use strict';
import template from './sourceList.html';
import controller from './sourceList.controller';

let sourceListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceListComponent;

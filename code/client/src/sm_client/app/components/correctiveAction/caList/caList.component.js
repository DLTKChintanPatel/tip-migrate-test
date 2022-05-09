'use strict';
import template from './caList.html';
import controller from './caList.controller';

let caListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caListComponent;

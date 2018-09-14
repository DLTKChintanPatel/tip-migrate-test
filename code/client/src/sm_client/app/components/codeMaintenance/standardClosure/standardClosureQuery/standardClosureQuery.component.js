'use strict';
import template from './standardClosureQuery.html!text';
import controller from './standardClosureQuery.controller';

let standardClosureQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureQueryComponent;

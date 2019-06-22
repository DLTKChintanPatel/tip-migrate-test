'use strict';
import template from './closing.html!text';
import controller from './closing.controller';

let closingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default closingComponent;
'use strict';
import template from './smAssociatedSubtiers.html-modified.js';
import controller from './smAssociatedSubtiers.controller';

let smAssociatedSubtiersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smAssociatedSubtiersComponent;

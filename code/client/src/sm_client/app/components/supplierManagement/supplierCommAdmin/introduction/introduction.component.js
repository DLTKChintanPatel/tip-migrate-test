'use strict';
import template from './introduction.html';
import controller from './introduction.controller';

let introductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default introductionComponent;
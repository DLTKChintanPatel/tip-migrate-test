'use strict';
import template from './introduction.html!text';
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
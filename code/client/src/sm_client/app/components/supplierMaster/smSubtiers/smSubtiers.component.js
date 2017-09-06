'use strict';
import template from './smSubtiers.html!text';
import controller from './smSubtiers.controller';

let smSubtiersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smSubtiersComponent;

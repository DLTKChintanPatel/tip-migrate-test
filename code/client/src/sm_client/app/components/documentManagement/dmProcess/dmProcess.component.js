'use strict';
import template from './dmProcess.html!text';
import controller from './dmProcess.controller';

let dmProcessComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmProcessComponent;
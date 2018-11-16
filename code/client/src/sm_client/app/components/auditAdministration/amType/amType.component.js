'use strict';
import template from './amType.html!text';
import controller from './amTypeState.controller';

let amTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeComponent;
'use strict';
import template from './loginId.html!text';
import controller from './loginIdState.controller';

let loginIdComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdComponent;
'use strict';
import template from './loginIdDetails.html!text';
import controller from './loginIdDetails.controller';

let loginIdDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdDetailsComponent;
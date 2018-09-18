'use strict';
import template from './taskCode.html!text';
import controller from './taskCode.controller';

let taskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeComponent;
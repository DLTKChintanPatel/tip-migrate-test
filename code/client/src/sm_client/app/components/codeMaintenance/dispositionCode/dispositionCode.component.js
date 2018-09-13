'use strict';
import template from './dispositionCode.html!text';
import controller from './dispositionCode.controller';

let dispositionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeComponent;
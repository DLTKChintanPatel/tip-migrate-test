'use strict';
import template from './causeCode.html!text';
import controller from './causeCode.controller';

let causeCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeComponent;
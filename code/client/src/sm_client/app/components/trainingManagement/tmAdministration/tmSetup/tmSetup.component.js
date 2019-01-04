'use strict';
import template from './tmSetup.html!text';
import controller from './tmSetup.controller';

let tmSetupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSetupComponent;
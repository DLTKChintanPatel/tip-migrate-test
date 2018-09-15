'use strict';
import template from './itemMasterControl.html!text';
import controller from './itemMasterControl.controller';

let itemMasterControlComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterControlComponent;

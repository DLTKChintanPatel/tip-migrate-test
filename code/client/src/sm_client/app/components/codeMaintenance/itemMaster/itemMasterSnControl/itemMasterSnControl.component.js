'use strict';
import template from './itemMasterSnControl.html!text';
import controller from './itemMasterSnControl.controller';

let itemMasterSnControlComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterSnControlComponent;

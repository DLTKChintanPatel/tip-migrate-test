'use strict';
import template from './itemMasterPartNumber.html!text';
import controller from './itemMasterPartNumber.controller';

let itemMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterPartNumberComponent;

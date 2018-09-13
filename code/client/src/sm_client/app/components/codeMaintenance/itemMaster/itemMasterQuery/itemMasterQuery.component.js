'use strict';
import template from './itemMasterQuery.html!text';
import controller from './itemMasterQuery.controller';

let itemMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterQueryComponent;

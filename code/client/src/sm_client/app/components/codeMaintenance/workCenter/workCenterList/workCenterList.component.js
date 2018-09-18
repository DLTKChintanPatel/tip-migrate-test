'use strict';
import template from './workCenterList.html!text';
import controller from './workCenterList.controller';

let workCenterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workCenterListComponent;

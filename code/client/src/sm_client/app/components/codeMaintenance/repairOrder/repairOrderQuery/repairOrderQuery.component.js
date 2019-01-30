'use strict';
import template from './repairOrderQuery.html!text';
import controller from './repairOrderQuery.controller';

let repairOrderQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderQueryComponent;

'use strict';
import template from './repairOrderFormView.html!text';
import controller from './repairOrderFormView.controller';

let repairOrderFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderFormViewComponent;
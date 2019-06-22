'use strict';
import template from './complaintCode.html!text';
import controller from './complaintCode.controller';

let complaintCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default complaintCodeComponent;
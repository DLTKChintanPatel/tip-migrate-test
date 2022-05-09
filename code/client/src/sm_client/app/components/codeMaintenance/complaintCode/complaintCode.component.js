'use strict';
import template from './complaintCode.html';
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
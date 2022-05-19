'use strict';
import template from './complaintCode.html-modified.js';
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
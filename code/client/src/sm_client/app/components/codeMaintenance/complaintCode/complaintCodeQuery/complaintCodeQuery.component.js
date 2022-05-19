'use strict';
import template from './complaintCodeQuery.html-modified.js';
import controller from './complaintCodeQuery.controller';

let complaintCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default complaintCodeQueryComponent;

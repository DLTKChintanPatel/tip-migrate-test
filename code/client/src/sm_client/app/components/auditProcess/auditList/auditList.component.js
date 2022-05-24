'use strict';
import template from './auditList.html-modified.js';
import controller from './auditList.controller';

let auditListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditListComponent;

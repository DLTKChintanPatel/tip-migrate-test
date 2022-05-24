'use strict';
import template from './auditTypeList.html-modified.js';
import controller from './auditTypeList.controller';

let auditTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditTypeListComponent;

'use strict';
import template from './auditTypeList.html';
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

'use strict';
import template from './auditList.html';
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

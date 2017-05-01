'use strict';
import template from './auditlist.html!text';
import controller from './auditlist.controller';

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

'use strict';
import template from './auditList.html!text';
import controller from './auditList.controller';
import './auditList.css!';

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

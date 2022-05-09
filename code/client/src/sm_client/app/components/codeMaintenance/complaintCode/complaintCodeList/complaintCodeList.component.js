'use strict';
import template from './complaintCodeList.html';
import controller from './complaintCodeList.controller';

let complaintCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default complaintCodeListComponent;

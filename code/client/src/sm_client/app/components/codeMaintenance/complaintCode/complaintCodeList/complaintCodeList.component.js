'use strict';
import template from './complaintCodeList.html!text';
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

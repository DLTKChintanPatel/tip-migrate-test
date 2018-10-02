// LINT_TAG 920CB4283E41E97C32C9E644D975C25F045F291C6876A2054065FD86354AAF76
'use strict';
import template from './workorderTypeList.html!text';
import controller from './workorderTypeList.controller';

let workorderTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workorderTypeListComponent;

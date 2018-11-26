// LINT_TAG 5BCECCE9A0734E86DC3C1611C5DF9AD418A6F78F55A236D49A36A2EBD4036E85
'use strict';
import template from './repairQuery.html!text';
import controller from './repairQuery.controller';

let repairQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairQueryComponent;

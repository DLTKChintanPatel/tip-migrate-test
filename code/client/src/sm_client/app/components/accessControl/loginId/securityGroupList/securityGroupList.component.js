// LINT_TAG 4238148168E2CC3EBED696F1C340FBC6EBCE9C329336A00BEE28A3F7A75F5A47
'use strict';
import template from './securityGroupList.html!text';
import controller from './securityGroupList.controller';

let securityGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default securityGroupListComponent;

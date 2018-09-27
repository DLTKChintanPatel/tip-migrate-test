// LINT_TAG 20DEE169138D495F0EDD8D1B163DB7526939E217C7660EBE43D7B88CE21EA19A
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

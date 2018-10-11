// LINT_TAG DCE3BBC7B1AEE104E6C3828EF4282F3E0782EE6D1F977E99E586AEAF8F594384
'use strict';
import template from './customerMasterQuery.html!text';
import controller from './customerMasterQuery.controller';

let customerMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterQueryComponent;

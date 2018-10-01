// LINT_TAG 4B591265A082D7D0544D5318D3DAA6609F96525E80D38FA26BA4C1BF50FADD07
'use strict';
import template from './securityGroupFindForm.html!text';
import controller from './securityGroupFindForm.controller';

let securityGroupFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default securityGroupFindFormComponent;
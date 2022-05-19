// LINT_TAG 2AFD0AB65F79C50E6EB11E69FEF5257DAB4F41992C724DF71B10C45C7BAB126B
'use strict';
import template from './securityGroupList.html-modified.js';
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

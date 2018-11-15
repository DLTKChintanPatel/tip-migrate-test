// LINT_TAG 3BD88E3647EFB65DB124A77B11C1729509FCA2B966C34AE9244367EB91BA9A68
'use strict';
import template from './caTypeRelApprovalGroup.html!text';
import controller from './caTypeRelApprovalGroup.controller';

let caTypeRelApprovalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelApprovalGroupComponent;
// LINT_TAG 2575C704BAE86EA6AA574FF5F4B1BCE8113A91E06A497B285169AEC22B315CF9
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
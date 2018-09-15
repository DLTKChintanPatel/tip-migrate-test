// LINT_TAG DEAD1DAB6547ED7B5C38B05F5AA4A25929D2BACFC9698A22CD05AB84322AC5E8
'use strict';
import template from './designAuthorityList.html!text';
import controller from './designAuthorityList.controller';

let designAuthorityListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityListComponent;

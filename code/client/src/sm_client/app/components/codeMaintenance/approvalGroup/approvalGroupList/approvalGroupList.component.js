// LINT_TAG 7B8D3807413980C1BF22ED3FB671D3BFDCE273F81E8BAF6F1C8C07A3461A8E08
'use strict';
import template from './approvalGroupList.html!text';
import controller from './approvalGroupList.controller';

let approvalGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupListComponent;

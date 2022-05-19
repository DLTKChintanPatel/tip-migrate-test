// LINT_TAG C4E216F61F4F66485A9AB5765E28792BC18FD098FA7A0D56002E55F93016D0D9
'use strict';
import template from './approvalGroupList.html-modified.js';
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

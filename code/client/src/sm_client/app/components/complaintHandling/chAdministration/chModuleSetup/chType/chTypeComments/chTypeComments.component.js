// LINT_TAG 3DFDA59F45EFDDA8C499B6519435F04C2F99477403EFCE380D97A7887A33DC74
'use strict';
import template from './chTypeComments.html-modified.js';
import controller from './chTypeComments.controller';

let chTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeCommentsComponent;
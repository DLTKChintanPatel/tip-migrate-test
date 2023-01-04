// LINT_TAG 9FFDDEEA18D8194AAE52E65A4D796F04FD0152FBA2AEDCB1F5146860601A562B
'use strict';
import template from './loginIdList.html-modified.js';
import controller from './loginIdList.controller';

let loginIdListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdListComponent;

// LINT_TAG 6ABCC0B6605E7E2881DD3EB4F83AFE0B5996644641AB1273F8EDD7B575B63EB
'use strict';
import template from './personnelMaster.html-modified.js';
import controller from './personnelMaster.controller';

let personnelMasterListGridConfig = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default personnelMasterListGridConfig;

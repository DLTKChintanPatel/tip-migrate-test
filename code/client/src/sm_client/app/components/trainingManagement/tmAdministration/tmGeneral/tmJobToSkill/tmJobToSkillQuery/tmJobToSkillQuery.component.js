// LINT_TAG 5C5DA5A570A40B9E071346467763E8049587C897915B3E99B2FC4EAD62E464AE
'use strict';
import template from './tmJobToSkillQuery.html-modified.js';
import controller from './tmJobToSkillQuery.controller';

let tmJobToSkillQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobToSkillQueryComponent;

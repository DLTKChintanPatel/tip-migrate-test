// LINT_TAG 4876BF27668A5DCB8FF1F6C69E05BC1009488447A2448C2E18F668999B97F018
'use strict';
import template from './tmJobToSkillRelation.html-modified.js';
import controller from './tmJobToSkillRelation.controller';

let tmJobToSkillRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobToSkillRelationComponent;

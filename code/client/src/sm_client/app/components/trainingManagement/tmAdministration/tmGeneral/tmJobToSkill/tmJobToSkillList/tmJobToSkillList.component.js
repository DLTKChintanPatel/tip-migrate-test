// LINT_TAG 1552063E34BB6B03EC02C3ADF4945483030C328F793BE84C5754CC004F5D8B37
'use strict';
import template from './tmJobToSkillList.html-modified.js';
import controller from './tmJobToSkillList.controller';

let tmJobToSkillListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobToSkillListComponent;

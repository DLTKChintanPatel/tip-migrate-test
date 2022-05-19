// LINT_TAG DB550B754B4795D5CCBC7B04494165933738A0CA0BAD543277AE442E146B1333
'use strict';
import template from './tmSkillRelationList.html-modified.js';
import controller from './tmSkillRelationList.controller';

let tmSkillRelationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillRelationListComponent;

// LINT_TAG CF610720513146433251B22E78B8514D8C723E42ABC18CB6FA5F46216500A77D
'use strict';
import template from './tmPersonnelToSkillRelationQuery.html-modified.js';
import controller from './tmPersonnelToSkillRelationQuery.controller';

let tmPersonnelToSkillRelationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelToSkillRelationQueryComponent;

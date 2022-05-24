// LINT_TAG A18F21A259E1FE3A1ADA8CB4466BD9A1CD0F8040F8A392158FD178E527CF452
'use strict';
import template from './tmPersonnelToSkillRelation.html-modified.js';
import controller from './tmPersonnelToSkillRelationState.controller';

let tmPersonnelToSkillRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelToSkillRelationComponent;

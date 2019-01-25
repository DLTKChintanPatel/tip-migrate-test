// LINT_TAG 63F2A08DA49FA28F3A187A5AA3636976939A65C4E11FF957A340494CA089A346
'use strict';
import template from './tmPersonnelToSkillRelation.html!text';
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

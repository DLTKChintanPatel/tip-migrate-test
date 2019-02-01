// LINT_TAG 314AD09F70C985CA3511FB05B1DDC6BA605ED8BB5394084E841146986A7E9C8C
'use strict';
import template from './tmPersonnelToSkillRelationList.html!text';
import controller from './tmPersonnelToSkillRelationList.controller';

let tmPersonnelToSkillRelationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelToSkillRelationListComponent;

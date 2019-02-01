// LINT_TAG 830D51AF2DBF6771F2C291F162C3E7B7EE458A97CF388CB4E48D3FA3522E2F7B
'use strict';
import template from './tmSkillRelationList.html!text';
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

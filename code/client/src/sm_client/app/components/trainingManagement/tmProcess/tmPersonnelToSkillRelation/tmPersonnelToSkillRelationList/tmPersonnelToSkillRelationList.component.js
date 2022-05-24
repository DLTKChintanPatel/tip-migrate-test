// LINT_TAG C5523B43B0D5010924000695B0F8D9874CB0623D0B4034297AF0E77355F0F191
'use strict';
import template from './tmPersonnelToSkillRelationList.html-modified.js';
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

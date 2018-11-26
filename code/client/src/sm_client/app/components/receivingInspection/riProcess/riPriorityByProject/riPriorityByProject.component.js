// LINT_TAG 3F4742A092827A11F214480A9246AD02B66774708A140BFF1421D6B7F0014A03
'use strict';
import template from './riPriorityByProject.html!text';
import controller from './riPriorityByProjectState.controller';

let riPriorityByProjectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectComponent;
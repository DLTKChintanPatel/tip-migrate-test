// LINT_TAG 376563789A04BC4088F4FE7C2BB8EDE5DEFA50C74EE6414C4AFF5531B1295388
'use strict';
import template from './riClause.html!text';
import controller from './riClauseState.controller';

let riClauseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseComponent;
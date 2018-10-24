// LINT_TAG 6A7AE8E31AFB25C5293A666CA496E4A51597AB93CF868B1E1B35C843436275B0
'use strict';

import template from './partGroupClauseCodeRelation.html!text';
import controller from './partGroupClauseCodeRelation.controller';

let partGroupClauseCodeRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupClauseCodeRelationComponent;

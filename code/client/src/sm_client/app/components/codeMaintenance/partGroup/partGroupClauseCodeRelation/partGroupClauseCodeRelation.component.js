// LINT_TAG 172BDC3980A8EF3575E096CC7429A4C1216B6D01F5580EE073A0F1BFB734A2E8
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

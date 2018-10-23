// LINT_TAG 92FB5EA5C766CF87752B4A1D9B74184940C7DE201E069698BE026BCF630600A0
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

// LINT_TAG A4FC2D6446A9446ADC654080C00B2B5DE740C0B33DC54DD71783E288C96F4955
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

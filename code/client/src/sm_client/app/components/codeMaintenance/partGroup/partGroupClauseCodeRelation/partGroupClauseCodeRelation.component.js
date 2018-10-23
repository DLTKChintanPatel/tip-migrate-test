// LINT_TAG A62BDBE318DB65C3501909D2FD7AE5237640DB87C8A48A13FFD54AE3C83EFB50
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

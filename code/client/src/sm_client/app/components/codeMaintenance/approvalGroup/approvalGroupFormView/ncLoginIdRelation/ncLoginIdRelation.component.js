// LINT_TAG 2F6A4B1661E131784B0C957B5A11B9EA6574BA3AD254E58DBE9F9642503D2B2A
'use strict';
import template from './ncLoginIdRelation.html!text';
import controller from './ncLoginIdRelation.controller';

let ncLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncLoginIdRelationComponent;

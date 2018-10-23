// LINT_TAG D66DC3380C45541ED9F40F33A0A631706DD59F8C7BB391988C6BA71533081E65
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

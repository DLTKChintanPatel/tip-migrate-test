// LINT_TAG 94F4994010F22CCA7409F8D39EAE15F3412D70654EF8C278739C9169C75D4C0D
'use strict';
import template from './caLoginIdRelation.html!text';
import controller from './caLoginIdRelation.controller';

let caLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caLoginIdRelationComponent;

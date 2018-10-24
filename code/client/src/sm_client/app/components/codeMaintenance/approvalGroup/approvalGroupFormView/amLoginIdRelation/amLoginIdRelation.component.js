// LINT_TAG 3EDD2D6AB0313C768BBC8D6382ABA4C09DCA018FB1A3B3F981BAE08F6B95F649
'use strict';
import template from './amLoginIdRelation.html!text';
import controller from './amLoginIdRelation.controller';

let amLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amLoginIdRelationComponent;

// LINT_TAG 2B173E1E79D6C53EB8C2CA3EF47942A692DD4C0FC29DB6B351FC5E29F618095A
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

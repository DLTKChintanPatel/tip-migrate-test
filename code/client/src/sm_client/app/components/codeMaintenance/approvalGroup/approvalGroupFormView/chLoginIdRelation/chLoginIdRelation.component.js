// LINT_TAG 3B4B7D6CFA3DDBE55C0B5FF8715C53D232C11C88C63832F00312F9D97F1E5AA5
'use strict';
import template from './chLoginIdRelation.html!text';
import controller from './chLoginIdRelation.controller';

let chLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLoginIdRelationComponent;

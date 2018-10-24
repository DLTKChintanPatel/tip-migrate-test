// LINT_TAG 1F11D0EA54A67C72F6AD8E2DD024DD50D2835401C93824BC60E3BE08E30DA00B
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

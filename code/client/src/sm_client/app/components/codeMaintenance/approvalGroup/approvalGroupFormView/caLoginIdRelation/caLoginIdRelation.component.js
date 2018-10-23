// LINT_TAG 40C7783CD3CA6791CCA027B9976F3D5F0B75D9559D80C3C7704688AB3BE667C9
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

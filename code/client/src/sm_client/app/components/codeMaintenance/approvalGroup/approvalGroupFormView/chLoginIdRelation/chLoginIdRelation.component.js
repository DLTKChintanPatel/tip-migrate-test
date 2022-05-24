// LINT_TAG AF332E3F1AF060838A2E6DD4E70A8C9048DFDCF6EA0A7D2704803D9CD5FD991A
'use strict';
import template from './chLoginIdRelation.html-modified.js';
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

// LINT_TAG 76F19DD5AEDAF6BEF78B418A88665CC9943B5B7E98BAB30378A185F4FC33E4E1
'use strict';
import template from './dmLoginIdRelation.html-modified.js';
import controller from './dmLoginIdRelation.controller';

let dmLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmLoginIdRelationComponent;

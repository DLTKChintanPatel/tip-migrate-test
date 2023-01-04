// LINT_TAG 6995E2D692E03E19CBDC620D79312FE125938796BE071A1BD58F50C704987050
'use strict';
import template from './ncLoginIdRelation.html-modified.js';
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

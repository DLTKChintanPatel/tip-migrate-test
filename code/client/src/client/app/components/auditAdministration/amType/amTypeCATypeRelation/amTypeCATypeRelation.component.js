// LINT_TAG D668AEE5685F7115909873F3251A3F272C92E2F54301F68090CAAB4317F43806
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypeCATypeRelation.html!text';
import controller from './amTypeCATypeRelation.controller';
import './amTypeCATypeRelation.css!';

let amTypeCATypeRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCATypeRelationComponent;

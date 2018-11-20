// LINT_TAG C66E1488BC95F7DADEAA3F09438B33505032B02AA90212CE5683803EFF6B7284
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypeCATypeRelation.html!text';
import controller from './amTypeCATypeRelation.controller';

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

// LINT_TAG A7B49053DBD36F24FFE414BD5742733AF4E4DA4BF0B1CE6BAB782253FE0129AC
'use strict';
import template from './gtProcessIdent.html!text';
import controller from './gtProcessIdent.controller';

let gtProcessIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessIdentComponent;

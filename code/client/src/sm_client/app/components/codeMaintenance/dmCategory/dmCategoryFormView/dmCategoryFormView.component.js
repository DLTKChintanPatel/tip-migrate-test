// LINT_TAG 81DE564D41010DCDF22B0059B8848BAED9ED067FA69C5593C1AEAD4654E5390A
'use strict';
import template from './dmCategoryFormView.html!text';
import controller from './dmCategoryFormView.controller';

let dmCategoryFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryFormViewComponent;

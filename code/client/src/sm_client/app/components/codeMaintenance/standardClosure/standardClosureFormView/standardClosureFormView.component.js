// LINT_TAG 5E1898BE374F876E2CF4F74DE44FC0E2344527E2DE639C7251712B8F93B57B60
'use strict';
import template from './standardClosureFormView.html!text';
import controller from './standardClosureFormView.controller';

let standardClosureFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureFormViewComponent;

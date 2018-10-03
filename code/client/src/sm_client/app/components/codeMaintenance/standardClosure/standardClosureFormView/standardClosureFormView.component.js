// LINT_TAG 1B1E47F3E2DD194CCA5FDEBFA1472B80C0080E2CFCF462B9E0B54565F2A599F4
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

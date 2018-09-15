// LINT_TAG 6174C000E055618945568AA9DE2A7C411ABE8726B4B701E5C3C1E344FA2CB6A4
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

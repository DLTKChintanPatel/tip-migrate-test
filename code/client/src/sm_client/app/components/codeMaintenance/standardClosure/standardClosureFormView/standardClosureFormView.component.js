// LINT_TAG 503D7542A09DA8A6A55EB70B0E7F3ED5CA03F24BE3BCE2491C869149F400A5A4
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

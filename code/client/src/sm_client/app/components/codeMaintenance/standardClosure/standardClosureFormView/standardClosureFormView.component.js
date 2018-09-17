// LINT_TAG 9CD17963E7D7AC0012DC6DDC2392DDB6390092C621976E5A2EF41C1D5EE8C582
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

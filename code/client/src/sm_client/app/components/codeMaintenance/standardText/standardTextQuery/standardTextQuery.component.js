// LINT_TAG E051CA3A52EAB20363B71C0443C633677AA3FE41D258AD74C4D6C37EF6CE058E
'use strict';
import template from './standardTextQuery.html!text';
import controller from './standardTextQuery.controller';

let standardTextQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextQueryComponent;

// LINT_TAG 719C337CD63DD22E98EE412DDF88CC4DB0C22F4643A70BE16845928E172AF03B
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

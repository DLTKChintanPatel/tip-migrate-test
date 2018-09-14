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

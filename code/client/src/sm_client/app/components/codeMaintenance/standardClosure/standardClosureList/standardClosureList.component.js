// LINT_TAG 540665C97B60EA49485D1B2A3F26B48E0961E961224A1508A1386B1C88D14677
'use strict';
import template from './standardClosureList.html!text';
import controller from './standardClosureList.controller';

let standardClosureListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureListComponent;

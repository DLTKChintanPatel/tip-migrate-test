// LINT_TAG E0FB9AFC6435E47A13259FA228A3BE62B9A91DC64F9EF74CB06FDFFEEA125A9E
'use strict';
import template from './sourceCodeQuery.html!text';
import controller from './sourceCodeQuery.controller';

let sourceCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeQueryComponent;

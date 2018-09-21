// LINT_TAG 453384D6CA2CD98D4CBD2E53D24928A61C644A5B1674B12FA9A5F998CE0890A7
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;

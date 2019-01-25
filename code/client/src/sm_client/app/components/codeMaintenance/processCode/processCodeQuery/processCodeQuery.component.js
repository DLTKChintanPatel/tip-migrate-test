// LINT_TAG 740C830FCB93E6CB6F5EF0405181A498601E2FED7520B2DE2B4F3B58D84D7659
'use strict';
import template from './processCodeQuery.html!text';
import controller from './processCodeQuery.controller';

let processCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeQueryComponent;

// LINT_TAG 6149375F729A6C484044B76C71A3F79D483BE0773526D5E0E719AE38CB7E0D29
'use strict';
import template from './chTypeRelProductSubGroup.html-modified.js';
import controller from './chTypeRelProductSubGroup.controller';

let chTypeRelProductSubGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelProductSubGroupComponent;
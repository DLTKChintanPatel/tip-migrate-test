// LINT_TAG 9FCB2AD92470DC546A28515497E51E13ED3FF5DB327C889ACFF74E8D6DCD20A8
'use strict';
import template from './chTypeRelProductGroup.html-modified.js';
import controller from './chTypeRelProductGroup.controller';

let chTypeRelProductGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelProductGroupComponent;
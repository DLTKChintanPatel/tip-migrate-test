// LINT_TAG A0AD642AB1487CF4CCBC9531A5B5BC711AE06378B7826A1A72C38F5E2C320F2B
'use strict';
import template from './standardTextList.html!text';
import controller from './standardTextList.controller';

let standardTextListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextListComponent;

// LINT_TAG 9DC40341ABE6FB1683E2E55F1AB03C6BC2E4F02CD5E160D66F03AB3C227539CD
'use strict';
import template from './bubble.html!text';
import controller from './bubble.controller';

let bubbleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default bubbleComponent;

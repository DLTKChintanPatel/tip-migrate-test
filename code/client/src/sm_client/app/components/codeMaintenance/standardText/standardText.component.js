// LINT_TAG BB683CFF1879F25347E7573C32183EFF3056E26D5B37C3A9FF23BAD2A48A03C8
'use strict';
import template from './standardText.html-modified.js';
import controller from './standardTextState.controller';

let standardTextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextComponent;
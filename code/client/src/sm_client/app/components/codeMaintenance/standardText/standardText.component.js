// LINT_TAG 7B7F0D4BAFC516AC2D089B7F5407DF67571BBF0036065544EBD32F99C9E34139
'use strict';
import template from './standardText.html!text';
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
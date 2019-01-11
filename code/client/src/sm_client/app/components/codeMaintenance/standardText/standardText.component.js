// LINT_TAG 52A90056D84F7078ACD607C08740DAC7D007077BFB8F55582674E3AD42314986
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
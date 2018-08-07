// LINT_TAG 79CE46AA04EB98944302E9CCE0D0A83F30A57233859E3452989C5E470BD28744
'use strict';
import template from './workInstructionQuery.html!text';
import controller from './workInstructionQuery.controller';

let workInstructionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionQueryComponent;
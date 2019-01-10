// LINT_TAG B3116EC771ED5D6E9DAB3EC20EF35543EDB575A63E5A016D7A7B90A98186D321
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
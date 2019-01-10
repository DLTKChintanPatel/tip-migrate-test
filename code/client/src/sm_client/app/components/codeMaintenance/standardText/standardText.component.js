// LINT_TAG 455EE104C193DC6B823AE2A2883E11B87EC4E1CB74F00477D5936C15D2A3C3E2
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
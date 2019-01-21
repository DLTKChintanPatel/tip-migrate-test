// LINT_TAG 31A70F0B280BA78CEEB329164D465EF1E0079F4EE7760F551BD4CF98B2758D13
'use strict';
import template from './chLetterTypeGeneral.html!text';
import controller from './chLetterTypeGeneral.controller';

let chLetterTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeGeneralComponent;

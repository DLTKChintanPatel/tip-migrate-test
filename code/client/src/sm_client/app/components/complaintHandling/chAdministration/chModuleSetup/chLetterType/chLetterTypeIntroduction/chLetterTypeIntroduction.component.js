// LINT_TAG 59180E0C6114B5899F18AFF3D63A308ACD6A412D8D4F98D1765575D5C4B16744
'use strict';
import template from './chLetterTypeIntroduction.html!text';
import controller from './chLetterTypeIntroduction.controller';

let chLetterTypeIntroductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeIntroductionComponent;

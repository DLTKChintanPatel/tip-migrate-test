// LINT_TAG EEE747288C7278F0289EC33783F7883E5DAF2FE2CB47D04AA4B873BC89C4B1EC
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

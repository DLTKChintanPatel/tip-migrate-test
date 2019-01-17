// LINT_TAG 875618531EC5756FBB8C580D1873B18BE1BFF63208999EB88EFB877FAB3F11CE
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

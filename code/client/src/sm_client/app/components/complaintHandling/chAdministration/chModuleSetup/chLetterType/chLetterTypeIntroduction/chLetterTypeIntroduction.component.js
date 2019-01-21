// LINT_TAG 1787A88E5512AE54666ACD994F5216759A1DD762E5D8DF2BCB2BC1B58FD7186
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

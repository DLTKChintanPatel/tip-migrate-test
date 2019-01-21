// LINT_TAG 4A9E9C06ED5EB3DA8A8CA7F77E131170A695E64D01E022A07DD279A37386FA3A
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

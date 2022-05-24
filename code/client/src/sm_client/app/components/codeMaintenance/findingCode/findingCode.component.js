// LINT_TAG 2CD3EBCBF6B2839588B58073331247ABCD7A7B695D6F5148D5AF92920702DA03
'use strict';
import template from './findingCode.html-modified.js';
import controller from './findingCodeState.controller';

let findingCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default findingCodeComponent;
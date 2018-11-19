// LINT_TAG 17E98C0DB6C49FEABE12E619B07D6BB29609E7FE5576AFC06B135A557D4B2E99
'use strict';
import template from './caLetter.html!text';
import controller from './caLetter.controller';

let caLetterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caLetterComponent;
// LINT_TAG 7D234C78307C39AD3EE5DA1270B74E7BD790A2A3FDA030E84E6216BDF69C4933
'use strict';
import template from './chLetterTypeList.html!text';
import controller from './chLetterTypeList.controller';

let chLetterTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeListComponent;

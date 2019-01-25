// LINT_TAG A641290C1A5C37A0E7A65A85C51CBED663574B8790DBB4D9E37726D43E833B8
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

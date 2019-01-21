// LINT_TAG 7882EA4491E3AEE7916B432F8B0DCEDBF8563271E0B408B3E56FEFA29017285D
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

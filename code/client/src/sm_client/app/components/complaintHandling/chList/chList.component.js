// LINT_TAG 8A18075154C1612FA2FDA7BF8D5ECDBB3F9C51D1198C3A48512F229C95B2B974
'use strict';
import template from './chList.html!text';
import controller from './chList.controller';

let chListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chListComponent;

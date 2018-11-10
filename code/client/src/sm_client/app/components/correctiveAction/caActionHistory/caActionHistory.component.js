// LINT_TAG 29ECA59DC008519A750500BA06770379DA40C699D2F807ADB0160676643DC533
'use strict';
import template from './caActionHistory.html!text';
import controller from './caActionHistory.controller';

let caActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caActionHistoryComponent;
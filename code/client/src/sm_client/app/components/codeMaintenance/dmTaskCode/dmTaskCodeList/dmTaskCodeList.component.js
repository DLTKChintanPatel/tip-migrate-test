// LINT_TAG FDDE696EB1E58F9538A2698D88F9191054A989606F27C453BA0FACD95CA11801
'use strict';
import template from './dmTaskCodeList.html!text';
import controller from './dmTaskCodeList.controller';

let dmTaskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskCodeListComponent;

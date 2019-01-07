// LINT_TAG 538D1A3487C905910DDE2A6538956823FC1B59E35E736FD0FEC70FB6E623C13
'use strict';
import template from './manufacturer.html!text';
import controller from './manufacturerState.controller';

let manufacturerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerComponent;
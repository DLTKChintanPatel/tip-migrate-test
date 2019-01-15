// LINT_TAG F265D31272B1EE27634489D55552C42154250724FA9D87755E42F89BB7800DC9
'use strict';
import template from './environmentList.html!text';
import controller from './environmentList.controller';

let environmentListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentListComponent;

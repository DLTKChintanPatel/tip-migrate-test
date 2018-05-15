// LINT_TAG 67093619426519524294327989170151172740966618605812296216842470929751824661761
'use strict';
import template from './shopFloorExecution.html!text';
import controller from './shopFloorExecutionState.controller';

let shopFloorExecutionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default shopFloorExecutionComponent;
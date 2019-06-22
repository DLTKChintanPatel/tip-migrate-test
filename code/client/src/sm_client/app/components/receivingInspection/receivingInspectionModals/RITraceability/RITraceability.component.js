// LINT_TAG 75B8F5FCA56413A3636C7A6493896BC61C2768CFCCFF712AA0E2BCBF4FBEFE05
'use strict';
import template from './RITraceability.html!text';
import controller from './RITraceability.controller';

let RITraceabilityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			saveevent: '@',
			confirmModalYesEvent: '@',
			confirmModalNoEvent: '@',
			warningModalOkEvent: '@'
		},
		bindToController: true
	};
};

export default RITraceabilityComponent;

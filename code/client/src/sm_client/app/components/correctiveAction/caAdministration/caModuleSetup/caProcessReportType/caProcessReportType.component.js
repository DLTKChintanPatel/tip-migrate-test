// LINT_TAG 17F0B0D84FC4A6BA236267DB0671FC8860DF37FDF68FC834561A8CBB49EE563C
'use strict';
import template from './caProcessReportType.html!text';
import controller from './caProcessReportTypeState.controller';

let caProcessReportTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caProcessReportTypeComponent;
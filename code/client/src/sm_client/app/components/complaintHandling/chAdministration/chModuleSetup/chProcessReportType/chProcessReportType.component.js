// LINT_TAG 44AAC90C97ECD896F666FB8CAD39B1AF828AB08358A57EE74BD37CF1877BB6BE
'use strict';
import template from './chProcessReportType.html!text';
import controller from './chProcessReportTypeState.controller';

let chProcessReportTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeComponent;
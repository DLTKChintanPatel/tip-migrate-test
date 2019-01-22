// LINT_TAG 83E8CBA722CDFBC53F3243F955296BED77B39E8F4DC62A34C397C1F94DE40985
'use strict';
import template from './chVoidComplaintQuery.html!text';
import controller from './chVoidComplaintQuery.controller';

let chVoidComplaintQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintQueryComponent;

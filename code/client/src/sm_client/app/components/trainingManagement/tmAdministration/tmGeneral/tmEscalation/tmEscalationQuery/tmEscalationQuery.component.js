// LINT_TAG FC2EBB5404AAF14E155FCBB77110C89040A586F7FD707E694FE6CA6B70E09C54
'use strict';
import template from './tmEscalationQuery.html!text';
import controller from './tmEscalationQuery.controller';

let tmEscalationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationQueryComponent;

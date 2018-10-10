// LINT_TAG E7B7E16ACC8667DA7CC81C972B69377C9ABCFCA3CE1011C1D9865EAAE7F25524
'use strict';

import template from './ncReportsPareto.html!text';
import controller from './ncReportsPareto.controller';

let ncReportsParetoComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncReportsParetoComponent;
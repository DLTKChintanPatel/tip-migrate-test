// LINT_TAG 1543ADF53AC73DDA37C8E4C70605F06AA4FCB48F3239E20E066232B418D41534
'use strict';
import template from './amPartGroupToCommonCrit.html!text';
import controller from './amPartGroupToCommonCrit.controller';

let amPartGroupToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupToCommonCritComponent;
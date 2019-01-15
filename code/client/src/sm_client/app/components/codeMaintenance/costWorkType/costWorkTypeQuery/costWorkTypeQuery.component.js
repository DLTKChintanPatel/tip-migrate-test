// LINT_TAG F404CF52F33F673889B99DCB887631FB32CB4A01C3F0499A06E4CF9F938A7801
'use strict';
import template from './costWorkTypeQuery.html!text';
import controller from './costWorkTypeQuery.controller';

let costWorkTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeQueryComponent;

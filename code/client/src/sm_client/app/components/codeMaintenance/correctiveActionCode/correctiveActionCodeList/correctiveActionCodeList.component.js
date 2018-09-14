// LINT_TAG BFFE90BBFA47A492A5D5EA0D9EB808AF2B149797200513564D6DE8D9B1341F75
'use strict';
import template from './correctiveActionCodeList.html!text';
import controller from './correctiveActionCodeList.controller';

let correctiveActionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeListComponent;

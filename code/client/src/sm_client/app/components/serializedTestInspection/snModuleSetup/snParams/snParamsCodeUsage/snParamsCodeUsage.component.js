// LINT_TAG 21BBF813B49C078113B052AE65EB24057656B68F3A83AEE3F4217B6FE04E6222
'use strict';
import template from './snParamsCodeUsage.html!text';
import controller from './snParamsCodeUsage.controller';

let snParamsCodeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsCodeUsageComponent;

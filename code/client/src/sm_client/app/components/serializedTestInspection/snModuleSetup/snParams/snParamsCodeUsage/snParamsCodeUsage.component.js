// LINT_TAG A37F1A7A46DB5AB1DC08664C2DDAA07ABA8B1A47DE127239C566A688C8189608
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

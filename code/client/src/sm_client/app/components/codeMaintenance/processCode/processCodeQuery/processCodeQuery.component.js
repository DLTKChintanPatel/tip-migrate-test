// LINT_TAG A2EF84EF9412B4338042D110E62FE4D29D8073D7421E6CC2B9EA69A168BECB2B
'use strict';
import template from './processCodeQuery.html!text';
import controller from './processCodeQuery.controller';

let processCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeQueryComponent;

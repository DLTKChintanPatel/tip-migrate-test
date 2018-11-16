// LINT_TAG BDB7C352978B30AD4527668453172C547800A2E763292239EF72A011B95D180F
'use strict';
import template from './sampling.html!text';
import controller from './sampling.controller';

let samplingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default samplingComponent;

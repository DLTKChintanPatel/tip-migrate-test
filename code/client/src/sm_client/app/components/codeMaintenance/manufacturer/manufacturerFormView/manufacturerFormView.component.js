// LINT_TAG 769E86D47D366480DE0DA7CF41A5723DE1DC9D7530E2760DD4D804D38ED4BEB3
'use strict';
import template from './manufacturerFormView.html!text';
import controller from './manufacturerFormView.controller';

let manufacturerFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerFormViewComponent;

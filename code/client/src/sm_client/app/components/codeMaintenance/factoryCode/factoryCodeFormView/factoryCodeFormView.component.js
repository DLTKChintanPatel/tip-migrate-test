// LINT_TAG FF7BA366E6867CDF9AF1DA1990EE6D2C1FDEA7A216E3193C42CD950A71AF1D5E
'use strict';
import template from './factoryCodeFormView.html!text';
import controller from './factoryCodeFormView.controller';

let factoryCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeFormViewComponent;

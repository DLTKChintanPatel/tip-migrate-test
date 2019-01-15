// LINT_TAG D79783D366AD4F4A77977C99329CB981841BEEFDA1178EF0AC7EF93BBE543A90
'use strict';
import template from './manufacturerSiteFormView.html!text';
import controller from './manufacturerSiteFormView.controller';

let manufacturerSiteFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteFormViewComponent;

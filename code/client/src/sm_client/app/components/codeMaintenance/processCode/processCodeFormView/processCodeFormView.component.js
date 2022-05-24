// LINT_TAG F29F4BF60F8CA04F7B2A7723E88A88447B04186DA56E6BB5AFB83B1BA40D7F77
'use strict';
import template from './processCodeFormView.html-modified.js';
import controller from './processCodeFormView.controller';

let processCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeFormViewComponent;

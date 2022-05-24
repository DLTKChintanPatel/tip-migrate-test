// LINT_TAG A372CD70BFB888181333FCF13978D306970BECD5201806B4C473378A2A3A163E
'use strict';
import template from './exportLicenseGridView.html-modified.js';
import controller from './exportLicenseGridView.controller';

let exportLicenseGridViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseGridViewComponent;

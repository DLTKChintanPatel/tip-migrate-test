// LINT_TAG 4F68495D4F42EA9277B9E790C774F1AEB6D3EA571EC1432C4769C45323539AC7
'use strict';
import template from './exportLicenseGridView.html!text';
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

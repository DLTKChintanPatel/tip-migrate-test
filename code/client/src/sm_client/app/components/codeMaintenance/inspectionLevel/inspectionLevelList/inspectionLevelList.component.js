// LINT_TAG D7096E2AF49FBA55B839E5D8049589AAD6D76B6BE01903BF74DDE38287EC55CB
'use strict';
import template from './inspectionLevelList.html-modified.js';
import controller from './inspectionLevelList.controller';

let inspectionLevelListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelListComponent;

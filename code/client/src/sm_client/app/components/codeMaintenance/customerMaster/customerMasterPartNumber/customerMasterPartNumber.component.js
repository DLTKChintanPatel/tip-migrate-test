// LINT_TAG 7F8D39046A005CFEF6D554B3021F7C3CABF5D677B3439F581162AADE9C928077
'use strict';
import template from './customerMasterPartNumber.html!text';
import controller from './customerMasterPartNumber.controller';

let customerMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterPartNumberComponent;

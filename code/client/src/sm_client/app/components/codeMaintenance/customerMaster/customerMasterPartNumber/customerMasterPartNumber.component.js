// LINT_TAG 6AB7B508F5D849EEF82A12FCCEA81D9CA07442F8D5720C38844B7B04F5FBA30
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

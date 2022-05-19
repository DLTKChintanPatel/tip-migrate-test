// LINT_TAG 6B9B7561C65913002B46C574C64290EDB6991E1598BBEC9A732F8FC1F2B2B465
'use strict';
import template from './customerMasterAddress.html-modified.js';
import controller from './customerMasterAddress.controller';

let customerMasterAddressComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterAddressComponent;
